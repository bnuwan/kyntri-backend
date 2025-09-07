# 🛡️ Kyntri - AI-Assisted EHS Safety Platform

> **⚠️ SECURITY NOTICE: Never commit AWS credentials to version control. Always use GitHub Secrets for sensitive information.**

A modern, serverless EHS (Environment, Health & Safety) platform built on AWS, focusing on incident reporting, CAPA management, inspections, and e-Permit-to-Work.

[![Deploy](https://github.com/your-org/kyntri/workflows/Deploy%20Kyntri%20EHS%20Platform/badge.svg)](https://github.com/your-org/kyntri/actions)
[![Security](https://github.com/your-org/kyntri/workflows/Security%20Checks/badge.svg)](https://github.com/your-org/kyntri/actions)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

## 🏗️ Architecture

### Frontend
- **React 18 PWA** with offline capabilities
- **TypeScript 5** for type safety
- **TailwindCSS** for mobile-first styling
- **Vite** for fast development and builds

### Backend
- **AWS Lambda** + **API Gateway** (serverless)
- **DynamoDB** single-table design
- **Cognito** for authentication
- **S3** for file storage
- **EventBridge** for event-driven architecture

### Infrastructure
- **AWS CDK** for Infrastructure as Code
- **Multi-region deployment** ready
- **KMS encryption** for data at rest
- **WAF protection** for security

## 🚀 Quick Start

### Prerequisites

- Node.js 20+
- pnpm 8+
- AWS CLI configured
- AWS CDK CLI

### 🔐 Secure Setup

1. **Create AWS IAM User** (don't use root account):
   ```bash
   # Create programmatic access user with minimal permissions
   aws iam create-user --user-name kyntri-deploy
   aws iam attach-user-policy --user-name kyntri-deploy --policy-arn arn:aws:iam::aws:policy/PowerUserAccess
   aws iam create-access-key --user-name kyntri-deploy
   ```

2. **Set up GitHub Secrets** (never commit credentials):
   ```
   Repository Settings → Secrets and Variables → Actions → New Secret
   
   Required Secrets:
   AWS_ACCESS_KEY_ID=your_access_key
   AWS_SECRET_ACCESS_KEY=your_secret_key
   AWS_REGION=us-east-2
   AWS_ACCOUNT_ID=your_account_id
   
   Optional for production:
   PROD_AWS_ACCESS_KEY_ID=prod_access_key
   PROD_AWS_SECRET_ACCESS_KEY=prod_secret_key
   SLACK_WEBHOOK_URL=your_slack_webhook
   ```

3. **Clone and Install**:
   ```bash
   git clone https://github.com/your-org/kyntri.git
   cd kyntri
   pnpm install
   ```

4. **Deploy Infrastructure**:
   ```bash
   cd infra
   pnpm cdk bootstrap  # First time only
   pnpm cdk deploy --context env=dev
   ```

5. **Start Development**:
   ```bash
   pnpm dev  # Starts all services
   ```

## 📁 Project Structure

```
kyntri/
├── 📁 packages/          # Shared libraries
│   ├── 📁 types/         # TypeScript types & Zod schemas
│   ├── 📁 auth/          # Authentication utilities
│   └── 📁 utils/         # Common utilities
├── 📁 services/          # Lambda handlers
├── 📁 web/              # React PWA frontend
├── 📁 infra/            # AWS CDK infrastructure
├── 📁 tests/            # Testing suites
├── 📁 .github/          # CI/CD workflows
└── 📄 README.md         # This file
```

## 🛠️ Development

### Commands

```bash
# Development
pnpm dev                 # Start all services in watch mode
pnpm build              # Build all packages
pnpm test               # Run all tests
pnpm lint               # Lint all packages
pnpm typecheck          # Type check all packages

# Infrastructure
cd infra
pnpm cdk diff           # Preview changes
pnpm cdk deploy         # Deploy to AWS
pnpm cdk destroy        # Destroy resources

# Frontend
cd web
pnpm dev                # Start dev server
pnpm build              # Production build
pnpm preview            # Preview build
```

### Environment Variables

Create `.env` files (never commit them):

```bash
# Copy example files
cp web/.env.example web/.env
cp infra/.env.example infra/.env

# Edit with your values
```

## 🔒 Security

### Security Features
- **Multi-tenant data isolation**
- **JWT authentication with Cognito**
- **Role-based access control (RBAC)**
- **Data encryption at rest (KMS)**
- **WAF protection**
- **Audit logging**

### Security Best Practices
1. **Never commit secrets** to version control
2. **Use GitHub Secrets** for CI/CD
3. **Enable MFA** on all accounts
4. **Regular security updates** via Dependabot
5. **Security scanning** on every PR

See [SECURITY.md](.github/SECURITY.md) for detailed security information.

## 🚢 Deployment

### Environments

| Environment | Branch | Auto-Deploy | URL |
|-------------|--------|-------------|-----|
| Development | `develop` | ✅ | https://dev.kyntri.com |
| Production | `main` | ✅ | https://app.kyntri.com |

### Manual Deployment

```bash
# Deploy to development
git push origin develop

# Deploy to production
git checkout main
git merge develop
git push origin main
```

### Infrastructure Deployment

```bash
# Deploy infrastructure only
cd infra
pnpm cdk deploy --context env=prod --require-approval never
```

## 🧪 Testing

### Test Types
- **Unit Tests**: Jest for business logic
- **Integration Tests**: API endpoint testing
- **E2E Tests**: Playwright for user flows
- **Security Tests**: Automated vulnerability scanning

### Running Tests

```bash
# All tests
pnpm test

# Specific package
pnpm --filter web test
pnpm --filter services test

# E2E tests
cd tests/e2e
pnpm test
```

## 📊 Monitoring

### Observability
- **CloudWatch Logs & Metrics**
- **X-Ray Tracing**
- **Custom Dashboards**
- **Automated Alerts**

### Health Checks
- API health endpoint: `/health`
- Infrastructure monitoring via CloudWatch
- Real-time error tracking

## 🤝 Contributing

1. **Fork the repository**
2. **Create feature branch**: `git checkout -b feature/amazing-feature`
3. **Follow coding standards**: Run `pnpm lint` and `pnpm typecheck`
4. **Add tests** for new features
5. **Commit changes**: Use conventional commits
6. **Push to branch**: `git push origin feature/amazing-feature`
7. **Open Pull Request**

### Coding Standards
- **TypeScript everywhere**
- **ESLint + Prettier** for formatting
- **Conventional Commits** for commit messages
- **Unit tests** for business logic
- **Documentation** for public APIs

## 🔄 CI/CD Pipeline

### GitHub Actions Workflows

1. **Deploy Pipeline** (`.github/workflows/deploy.yml`)
   - Builds and tests all packages
   - Security scanning
   - Deploys to AWS environments
   - Slack notifications

2. **Security Pipeline** (`.github/workflows/security.yml`)
   - Dependency vulnerability scanning
   - Static code analysis
   - Secret detection
   - Infrastructure security checks

### Pipeline Stages

```mermaid
graph LR
    A[Code Push] --> B[Build & Test]
    B --> C[Security Scan]
    C --> D[Deploy Dev]
    D --> E[Integration Tests]
    E --> F[Deploy Prod]
    F --> G[Notify]
```

## 💰 Cost Optimization

### Serverless Benefits
- **Pay-per-use pricing**
- **Auto-scaling**
- **No server management**
- **Built-in high availability**

### Estimated Monthly Costs
- **Small deployment** (< 1000 users): $50-200
- **Medium deployment** (1000-10000 users): $200-800
- **Large deployment** (10000+ users): $800-3000

## 📞 Support

### Getting Help
- **Documentation**: See `/docs` folder
- **Issues**: Create GitHub issue
- **Security**: Email security@kyntri.com
- **Community**: Join our Discord

### Support Tiers
- **Community**: GitHub issues and discussions
- **Professional**: Email support with SLA
- **Enterprise**: Dedicated support team

## 📋 Roadmap

### Version 0.1 (Current)
- ✅ Core incident management
- ✅ Basic CAPA workflow
- ✅ User authentication
- ✅ Mobile PWA

### Version 0.2 (Q1 2024)
- 🔄 Advanced permit management
- 🔄 Inspection workflows
- 🔄 AI-powered categorization
- 🔄 Advanced reporting

### Version 0.3 (Q2 2024)
- ⏳ Multi-language support
- ⏳ Advanced analytics
- ⏳ Third-party integrations
- ⏳ Mobile app (native)

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- AWS for serverless platform
- React community for excellent tooling
- Open source contributors
- EHS professionals for domain expertise

---

**⚠️ Security Reminder**: Always keep your AWS credentials secure and never commit them to version control. Use GitHub Secrets for all sensitive information.