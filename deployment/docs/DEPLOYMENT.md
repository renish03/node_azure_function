# Azure Functions Deployment Guide

This guide explains how to deploy your Node.js Azure Functions using CI/CD.

## Prerequisites

- Azure subscription
- Azure Function App created in your Azure account
- GitHub or Azure DevOps repository
- Azure CLI installed locally (optional, for manual setup)

---

## Option 1: GitHub Actions (Recommended)

### Setup Steps

#### 1. Create Azure Service Principal

```bash
az ad sp create-for-rbac --name "azure-function-ci-cd" --role contributor \
  --scopes /subscriptions/{SUBSCRIPTION_ID}/resourceGroups/{RESOURCE_GROUP}
```

Store the output JSON—you'll need it for the secrets.

#### 2. Add GitHub Secrets

Go to **Settings → Secrets and variables → Actions** in your GitHub repository and add:

- **`AZURE_CREDENTIALS`**: Paste the entire JSON output from the service principal command
- **`AZURE_FUNCTIONAPP_PUBLISH_PROFILE`**: 
  1. Go to Azure Portal → Your Function App → Get publish profile (download file)
  2. Copy the entire XML content and paste it as the secret value

#### 3. Update the Workflow File

Edit `.github/workflows/deploy.yml`:
- Replace `my-azure-function-app` with your actual Azure Function App name
- Verify the Node.js version matches your project (currently 24.x)

#### 4. Trigger Deployment

Push to the `main` branch:
```bash
git add .
git commit -m "Add CI/CD deployment"
git push origin main
```

The workflow will:
1. ✅ Check out code
2. ✅ Install dependencies
3. ✅ Run tests
4. ✅ Deploy to Azure (if on `main` branch)

---

## Option 2: Azure Pipelines

### Setup Steps

#### 1. Create Azure DevOps Project

- Go to [Azure DevOps](https://dev.azure.com)
- Create a new project
- Connect your Git repository

#### 2. Create Service Connection

In Azure DevOps:
1. **Project Settings** → **Service connections**
2. Create new **Azure Resource Manager** service connection
3. Name it (e.g., `AzureConnection`)
4. Select your subscription and resource group

#### 3. Create Pipeline

1. Go to **Pipelines** → **New Pipeline**
2. Select **Existing Azure Pipelines YAML** 
3. Point to `deployment/azure-pipelines.yml`
4. Save and run

#### 4. Update Pipeline Variables

Edit `deployment/azure-pipelines.yml`:
- Replace `my-azure-function-app` with your Function App name
- Update `AzureServiceConnection` to match your service connection name from step 2

---

## Manual Deployment (Without CI/CD)

### Using Azure CLI

```bash
# Build
npm install
npm run test

# Deploy
func azure functionapp publish {YOUR_FUNCTION_APP_NAME}
```

### Using Azure Portal

1. Download publish profile from Function App
2. Deploy using VS Code Azure Functions extension
3. Or use Azure Portal's deployment center to connect your repo

---

## Environment Variables

Configure these in your Azure Function App:

**Application Settings** (in Azure Portal):

| Key | Value | Notes |
|-----|-------|-------|
| `NODE_ENV` | `production` | Set to production in Azure |
| `LOG_LEVEL` | `info` | Logging level |
| `APPINSIGHTS_INSTRUMENTATION_KEY` | `your-key` | Optional: Application Insights |

---

## Monitoring & Troubleshooting

### View Deployment Status

**GitHub Actions:**
- Go to **Actions** tab in your repository
- Click the workflow run to see logs

**Azure Pipelines:**
- Go to **Pipelines** → select your pipeline
- Click the build number to see detailed logs

### Common Issues

| Issue | Solution |
|-------|----------|
| Authentication failed | Verify secrets are correctly set in GitHub/Azure DevOps |
| Publish profile expired | Download a fresh publish profile from Azure Portal |
| Node version mismatch | Ensure `NODE_VERSION` env var matches your `package.json` |
| Tests fail | Run `npm run test` locally and fix issues before pushing |

---

## Testing Before Deployment

Always test locally first:

```bash
# Install dependencies
npm install

# Run tests
npm run test

# Test locally with Azure Functions Core Tools
func start

# Or use the local server
npm run dev
```

---

## Security Best Practices

1. ✅ Never commit secrets to version control
2. ✅ Use managed identities when possible instead of service principals
3. ✅ Rotate publish profiles periodically
4. ✅ Restrict deployment permissions using RBAC
5. ✅ Review deployment logs for suspicious activity
6. ✅ Use environment-specific configurations (dev, staging, production)

---

## Next Steps

- Configure Application Insights for monitoring
- Set up custom domain name for your function app
- Add API Management layer for additional security
- Implement rate limiting and authentication
