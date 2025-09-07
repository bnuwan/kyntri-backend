# 🚀 Kyntri EHS Platform - Deployment Guide

This guide will help you deploy the Kyntri EHS Platform to AWS using CDK.

## 📋 Prerequisites

### 1. Required Software
- **Node.js 20+** (check: `node --version`)
- **pnpm 8+** (check: `pnpm --version`)  
- **AWS CLI v2** (check: `aws --version`)
- **AWS CDK CLI** (install: `npm install -g aws-cdk`)

### 2. AWS Account Setup
- AWS Account with billing enabled
- AWS CLI configured with appropriate credentials
- IAM permissions for CDK deployment

## 🔐 Step 1: AWS Credentials Setup

### Option A: AWS CLI Configuration (Recommended for development)
```bash
# Configure AWS CLI
aws configure

# Enter your credentials:
# AWS Access Key ID: [your-access-key]
# AWS Secret Access Key: [your-secret-key]
# Default region name: us-east-2
# Default output format: json

# Test the configuration
aws sts get-caller-identity
```

### Option B: Environment Variables
```bash
export AWS_ACCESS_KEY_ID=your-access-key
export AWS_SECRET_ACCESS_KEY=your-secret-key
export AWS_DEFAULT_REGION=us-east-2
```

### Option C: AWS SSO (Recommended for production)
```bash
aws configure sso
aws sso login
```

## 🏗️ Step 2: Deploy Infrastructure

### Quick Deployment (Automated)
```bash
# Make the deployment script executable
chmod +x deploy.sh

# Deploy to development environment
./deploy.sh dev

# Deploy to production environment  
./deploy.sh prod
```

### Manual Deployment (Step by Step)

#### 1. Bootstrap CDK (First time only)
```bash
# Get your AWS account ID
AWS_ACCOUNT=$(aws sts get-caller-identity --query Account --output text)
AWS_REGION=us-east-2

# Bootstrap CDK in your account/region
cdk bootstrap aws://$AWS_ACCOUNT/$AWS_REGION
```

#### 2. Install Dependencies
```bash
# Install all dependencies
pnpm install

# Navigate to infrastructure
cd infra
pnpm install
```

#### 3. Build and Deploy
```bash
# Build TypeScript
pnpm build

# Preview what will be deployed
cdk diff --context env=dev

# Deploy the infrastructure
cdk deploy --all --context env=dev --require-approval never
```

## 📊 Step 3: Verify Deployment

### Check CloudFormation Stacks
```bash
# List all stacks
aws cloudformation list-stacks --stack-status-filter CREATE_COMPLETE UPDATE_COMPLETE

# Get stack outputs
aws cloudformation describe-stacks --stack-name Kyntri-dev --query 'Stacks[0].Outputs'
```

### Test API Endpoints
```bash
# Get API URL from outputs
API_URL=$(aws cloudformation describe-stacks --stack-name Kyntri-dev --query 'Stacks[0].Outputs[?OutputKey==`ApiUrl`].OutputValue' --output text)

# Test health endpoint
curl $API_URL/health
```

## 🌍 Step 4: Environment-Specific Deployments

### Development Environment
```bash
cdk deploy --context env=dev
```

### Staging Environment  
```bash
cdk deploy --context env=stage
```

### Production Environment
```bash
cdk deploy --context env=prod
```

## 🔧 Configuration

### Environment Variables
The CDK stack uses different configurations based on the environment:

```typescript
// infra/src/config/environment.ts
const environments = {
  dev: {
    environment: 'dev',
    region: 'us-east-2',
    enableWaf: false,
    logLevel: 'DEBUG'
  },
  prod: {
    environment: 'prod', 
    region: 'us-east-2',
    enableWaf: true,
    logLevel: 'ERROR'
  }
}
```

### Custom Configuration
You can override settings by modifying `infra/src/config/environment.ts` or using context variables:

```bash
cdk deploy --context env=dev --context logLevel=INFO
```

## 📤 Step 5: Deploy Application Code

### 1. Build Services
```bash
cd services
pnpm build
```

### 2. Deploy Lambda Functions
The Lambda functions are automatically deployed with the infrastructure, but you can update them individually:

```bash
# Update a specific function
aws lambda update-function-code \
  --function-name kyntri-dev-create-incident \
  --zip-file fileb://dist/handlers/incidents/create-incident.zip
```

### 3. Deploy Frontend
```bash
cd web

# Build with correct API URL
VITE_API_BASE_URL=$API_URL pnpm build

# Deploy to S3 (bucket created by CDK)
aws s3 sync dist/ s3://kyntri-web-dev-$AWS_ACCOUNT --delete

# Invalidate CloudFront cache (if using CDN)
aws cloudfront create-invalidation --distribution-id $DISTRIBUTION_ID --paths "/*"
```

## 🔍 Troubleshooting

### Common Issues

#### 1. CDK Bootstrap Errors
```bash
# If bootstrap fails, try with explicit region
cdk bootstrap aws://123456789012/us-east-2

# Check if bootstrap stack exists
aws cloudformation describe-stacks --stack-name CDKToolkit
```

#### 2. Permission Errors
```bash
# Check your IAM permissions
aws iam get-user
aws sts get-caller-identity

# Ensure your user has AdministratorAccess or PowerUserAccess
```

#### 3. Stack Deployment Fails
```bash
# Check CloudFormation events
aws cloudformation describe-stack-events --stack-name Kyntri-dev

# Get detailed error information
aws logs describe-log-groups --log-group-name-prefix /aws/lambda/kyntri-dev
```

#### 4. Resource Limits
```bash
# Check service quotas
aws service-quotas get-service-quota --service-code lambda --quota-code L-B99A9384

# Request quota increases if needed
aws service-quotas request-service-quota-increase \
  --service-code lambda \
  --quota-code L-B99A9384 \
  --desired-value 1000
```

### Debugging Commands
```bash
# CDK diagnostics
cdk doctor

# List all stacks
cdk list

# Show stack template
cdk synth Kyntri-dev

# Compare deployed vs local
cdk diff --context env=dev
```

## 🗑️ Cleanup (Destroy Resources)

### Development Environment
```bash
cdk destroy --context env=dev
```

### All Environments
```bash
# Be careful with this command!
cdk destroy --all
```

### Manual Cleanup
If CDK destroy fails, you can manually delete resources:

```bash
# Delete S3 buckets (empty them first)
aws s3 rm s3://kyntri-attachments-dev-$AWS_ACCOUNT --recursive
aws s3 rb s3://kyntri-attachments-dev-$AWS_ACCOUNT

# Delete CloudFormation stack
aws cloudformation delete-stack --stack-name Kyntri-dev
```

## 📈 Monitoring Deployment

### CloudWatch Dashboards
After deployment, check the CloudWatch dashboard:
- AWS Console → CloudWatch → Dashboards → Kyntri-dev

### Key Metrics to Monitor
- Lambda function invocations and errors
- DynamoDB read/write capacity
- API Gateway request count and latency
- S3 bucket size and requests

### Alarms
The CDK stack creates alarms for:
- Lambda function errors
- DynamoDB throttling
- API Gateway 5XX errors

## 🔄 CI/CD Integration

For automated deployments, see the GitHub Actions workflows in `.github/workflows/`:

- `deploy.yml` - Main deployment pipeline
- `security.yml` - Security scanning

### Required GitHub Secrets
```
AWS_ACCESS_KEY_ID
AWS_SECRET_ACCESS_KEY  
AWS_REGION
AWS_ACCOUNT_ID
```

## 📞 Support

If you encounter issues:

1. **Check the logs**: CloudWatch Logs for detailed error messages
2. **Review the documentation**: AWS CDK documentation
3. **Community support**: CDK GitHub issues and Stack Overflow
4. **AWS Support**: For account-specific issues

## 🎯 Post-Deployment Checklist

After successful deployment:

- [ ] Test API health endpoint
- [ ] Verify DynamoDB tables created
- [ ] Check S3 buckets and policies
- [ ] Test Cognito user pool
- [ ] Validate IAM roles and policies  
- [ ] Review CloudWatch logs and metrics
- [ ] Test frontend deployment
- [ ] Configure domain name (if applicable)
- [ ] Set up monitoring alerts
- [ ] Document environment-specific configurations

---

**🎉 Congratulations!** Your Kyntri EHS Platform is now deployed and ready to use!