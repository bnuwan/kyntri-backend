#!/bin/bash

# Simplified infrastructure deployment script
set -e

echo "🚀 Deploying Kyntri Infrastructure"
echo "=================================="

# Navigate to infrastructure directory
cd infra

# Check if CDK is available
if ! command -v cdk &> /dev/null; then
    echo "Installing AWS CDK globally..."
    npm install -g aws-cdk
fi

# Get AWS account info (will fail if credentials are invalid)
echo "Checking AWS credentials..."
AWS_ACCOUNT=$(aws sts get-caller-identity --query Account --output text 2>/dev/null || echo "UNKNOWN")
AWS_REGION=${AWS_DEFAULT_REGION:-us-east-2}

if [ "$AWS_ACCOUNT" = "UNKNOWN" ]; then
    echo "⚠️  WARNING: AWS credentials not configured or invalid"
    echo "Please configure your AWS credentials using:"
    echo "  aws configure"
    echo "  OR"
    echo "  export AWS_ACCESS_KEY_ID=your-key"
    echo "  export AWS_SECRET_ACCESS_KEY=your-secret"
    echo "  export AWS_DEFAULT_REGION=us-east-2"
    echo ""
    echo "Continuing with deployment (will fail without valid credentials)..."
else
    echo "✅ AWS Account: $AWS_ACCOUNT"
    echo "✅ AWS Region: $AWS_REGION"
fi

# Bootstrap CDK (if needed)
echo "Checking CDK bootstrap status..."
if ! aws cloudformation describe-stacks --stack-name CDKToolkit --region $AWS_REGION &> /dev/null; then
    echo "Bootstrapping CDK..."
    cdk bootstrap aws://$AWS_ACCOUNT/$AWS_REGION
else
    echo "✅ CDK already bootstrapped"
fi

# Synthesize templates
echo "Synthesizing CloudFormation templates..."
cdk synth --context env=dev

# Show deployment plan
echo "Deployment plan:"
cdk diff --context env=dev

# Deploy infrastructure
echo "Deploying infrastructure..."
cdk deploy --all \
    --context env=dev \
    --require-approval never \
    --outputs-file ../cdk-outputs.json

echo ""
echo "🎉 Infrastructure deployment completed!"

# Display outputs
if [ -f "../cdk-outputs.json" ]; then
    echo "Deployment outputs saved to cdk-outputs.json"
    
    # Try to extract key outputs
    if command -v jq &> /dev/null; then
        API_URL=$(cat ../cdk-outputs.json | jq -r '.[keys[0]].ApiUrl // "Not found"')
        USER_POOL_ID=$(cat ../cdk-outputs.json | jq -r '.[keys[0]].UserPoolId // "Not found"')
        echo ""
        echo "Key outputs:"
        echo "🌐 API URL: $API_URL"
        echo "🔐 User Pool ID: $USER_POOL_ID"
    fi
fi

echo ""
echo "Next steps:"
echo "1. Configure your frontend with the API URL"
echo "2. Create test users in Cognito"
echo "3. Test the API endpoints"