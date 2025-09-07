#!/bin/bash

set -e  # Exit on any error

echo "🚀 Kyntri EHS Platform - CDK Deployment Script"
echo "=============================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

print_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

# Check prerequisites
echo ""
print_info "Checking prerequisites..."

# Check AWS CLI
if ! command -v aws &> /dev/null; then
    print_error "AWS CLI is not installed. Please install it first."
    exit 1
fi

# Check CDK CLI
if ! command -v cdk &> /dev/null; then
    print_error "AWS CDK CLI is not installed. Installing now..."
    npm install -g aws-cdk
fi

# Check AWS credentials
print_info "Checking AWS credentials..."
if ! aws sts get-caller-identity &> /dev/null; then
    print_error "AWS credentials not configured or invalid."
    echo "Please run: aws configure"
    exit 1
fi

# Get AWS account info
AWS_ACCOUNT=$(aws sts get-caller-identity --query Account --output text)
AWS_REGION=${AWS_DEFAULT_REGION:-us-east-2}

print_status "AWS Account: $AWS_ACCOUNT"
print_status "AWS Region: $AWS_REGION"

# Set environment (default to dev)
ENVIRONMENT=${1:-dev}
print_status "Deployment Environment: $ENVIRONMENT"

# Check if this is the first deployment
if ! aws cloudformation describe-stacks --stack-name CDKToolkit --region $AWS_REGION &> /dev/null; then
    print_warning "CDK not bootstrapped in this region. Bootstrapping now..."
    
    print_info "Bootstrapping CDK..."
    cdk bootstrap aws://$AWS_ACCOUNT/$AWS_REGION
    
    if [ $? -eq 0 ]; then
        print_status "CDK bootstrap completed successfully!"
    else
        print_error "CDK bootstrap failed!"
        exit 1
    fi
else
    print_status "CDK already bootstrapped in this region"
fi

# Navigate to infrastructure directory
cd infra

# Install dependencies
print_info "Installing dependencies..."
pnpm install

# Build TypeScript
print_info "Building TypeScript..."
pnpm build

# Synthesize CloudFormation template (dry run)
print_info "Synthesizing CloudFormation templates..."
cdk synth --context env=$ENVIRONMENT

if [ $? -ne 0 ]; then
    print_error "CDK synthesis failed!"
    exit 1
fi

print_status "CDK synthesis completed successfully!"

# Show what will be deployed
print_info "Showing deployment diff..."
cdk diff --context env=$ENVIRONMENT

# Ask for confirmation (skip in CI/CD)
if [ -z "$CI" ]; then
    echo ""
    read -p "Do you want to proceed with the deployment? (y/N): " -n 1 -r
    echo ""
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        print_warning "Deployment cancelled by user"
        exit 0
    fi
fi

# Deploy the stack
print_info "Deploying infrastructure..."
echo "This may take 10-15 minutes for the first deployment..."

cdk deploy --all \
    --context env=$ENVIRONMENT \
    --require-approval never \
    --outputs-file ../cdk-outputs.json

if [ $? -eq 0 ]; then
    echo ""
    print_status "🎉 Deployment completed successfully!"
    echo ""
    print_info "CDK Outputs saved to: cdk-outputs.json"
    
    # Display important outputs
    if [ -f "../cdk-outputs.json" ]; then
        print_info "Key Infrastructure Details:"
        echo "=========================="
        
        # Extract and display key outputs
        API_URL=$(cat ../cdk-outputs.json | jq -r '.["Kyntri-'$ENVIRONMENT'"].ApiUrl // "Not found"')
        USER_POOL_ID=$(cat ../cdk-outputs.json | jq -r '.["Kyntri-'$ENVIRONMENT'"].UserPoolId // "Not found"')
        WEB_BUCKET=$(cat ../cdk-outputs.json | jq -r '.["Kyntri-'$ENVIRONMENT'"].AttachmentsBucketName // "Not found"')
        
        echo "🌐 API URL: $API_URL"
        echo "🔐 User Pool ID: $USER_POOL_ID"
        echo "🪣 S3 Bucket: $WEB_BUCKET"
        echo ""
        
        print_info "Save these values for your frontend configuration!"
    fi
    
    # Next steps
    echo ""
    print_info "Next Steps:"
    echo "==========="
    echo "1. Update your frontend environment variables"
    echo "2. Deploy your Lambda functions"
    echo "3. Deploy your React frontend"
    echo "4. Test the deployment"
    echo ""
    
else
    print_error "Deployment failed!"
    echo ""
    print_info "Common issues and solutions:"
    echo "• Check AWS credentials and permissions"
    echo "• Verify AWS account limits (VPC, IAM roles, etc.)"
    echo "• Check CloudFormation console for detailed error messages"
    echo "• Run 'cdk doctor' to diagnose issues"
    exit 1
fi