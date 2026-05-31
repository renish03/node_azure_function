# Deployment Checklist

Complete these steps to deploy your Azure Functions via CI/CD.

## Pre-Deployment Setup

- [ ] Create Azure Function App in Azure Portal
- [ ] Note your Function App name
- [ ] Note your Azure subscription ID and resource group name
- [ ] Push code to GitHub or Azure DevOps repository

## GitHub Actions Setup

1. **Create Service Principal**
   ```bash
   az ad sp create-for-rbac --name "azure-function-ci-cd" --role contributor \
     --scopes /subscriptions/{SUBSCRIPTION_ID}/resourceGroups/{RESOURCE_GROUP}
   ```

2. **Add GitHub Secrets** (Settings → Secrets and variables → Actions)
   - [ ] `AZURE_CREDENTIALS` → (paste JSON from step 1)
   - [ ] `AZURE_FUNCTIONAPP_PUBLISH_PROFILE` → (download from Azure Portal)

3. **Update Workflow**
   - [ ] Edit `.github/workflows/deploy.yml` at **project root**
   - [ ] Replace `my-azure-function-app` with your app name
   - [ ] Commit and push to `main` branch

4. **Monitor Deployment**
   - [ ] Go to Actions tab
   - [ ] Watch the workflow run
   - [ ] Verify functions are deployed

## Azure Pipelines Setup

1. **Create Service Connection**
   - [ ] Go to Azure DevOps project
   - [ ] Project Settings → Service connections
   - [ ] Create Azure Resource Manager connection

2. **Update Pipeline File**
   - [ ] Edit `deployment/azure-pipelines.yml`
   - [ ] Replace `my-azure-function-app` with your app name
   - [ ] Replace `AzureServiceConnection` with your connection name

3. **Create Pipeline**
   - [ ] Go to Pipelines → New Pipeline
   - [ ] Select `deployment/azure-pipelines.yml`
   - [ ] Save and run

4. **Configure Variables** (Optional)
   - [ ] Set `NODE_ENV = production`
   - [ ] Set other required environment variables

## Verification

After deployment, verify your functions work:

```bash
# Test the hello function
curl https://{YOUR_APP_NAME}.azurewebsites.net/api/hello?name=Azure

# Test the customer function
curl -X POST https://{YOUR_APP_NAME}.azurewebsites.net/api/customer \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Customer","description":"Test description"}'
```

Expected responses:
- **Hello**: `{"message":"Hello, Azure!","nodeVersion":"v24.x.x"}`
- **Customer**: `{"success":true,"message":"Customer processed: Test Customer",...}`

## Troubleshooting

| Issue | Check |
|-------|-------|
| Build fails | Run `npm install && npm run test` locally |
| Deploy fails | Verify secrets are correct |
| Functions not found | Verify `src/functions` structure |
| Wrong Node version | Check environment variables in pipeline |

## Monitoring

- [ ] Enable Application Insights
- [ ] View logs in Azure Portal → Function App → Monitor
- [ ] Set up alerts for failures

## Security

- [ ] Rotate publish profile monthly
- [ ] Review IAM roles for least privilege
- [ ] Enable MFA for Azure account
- [ ] Use managed identity for production
