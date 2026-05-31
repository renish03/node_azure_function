# Deployment Folder

Central location for all CI/CD, infrastructure, and deployment configurations.

## Folder Structure

```
deployment/
├── .github/
│   └── workflows/
│       ├── deploy.yml                 # GitHub Actions workflow (reference)
│       └── test.yml                   # Optional: test-only workflow
│
├── azure-pipelines.yml                # Azure Pipelines definition
│
├── bicep/                             # Infrastructure-as-Code (if needed)
│   ├── main.bicep                     # Main template
│   └── variables.bicep                # Parameter file
│
├── scripts/                           # Deployment scripts
│   ├── deploy.sh                      # Linux/Mac deployment script
│   └── deploy.ps1                     # Windows PowerShell script
│
├── config/                            # Environment-specific configs
│   ├── dev.json
│   ├── staging.json
│   └── prod.json
│
└── docs/
    ├── DEPLOYMENT.md                  # Setup and deployment guide
    ├── DEPLOYMENT_CHECKLIST.md        # Quick reference checklist
    ├── STRUCTURE.md                   # This folder structure
    └── TROUBLESHOOTING.md             # Common issues & fixes
```

## Key Files

### GitHub Actions
- **Location**: `.github/workflows/deploy.yml` (at **project root**)
  - GitHub requires this exact path for workflow detection
  - Reference copy available in `deployment/.github/workflows/` for documentation

### Azure Pipelines
- **Location**: `deployment/azure-pipelines.yml`
- Define multi-stage pipeline (Build → Test → Deploy)
- Specify Azure service connection and function app name

### Documentation
- **DEPLOYMENT.md** — Complete setup guide for GitHub Actions and Azure Pipelines
- **DEPLOYMENT_CHECKLIST.md** — Step-by-step checklist for first-time setup
- **STRUCTURE.md** — Explains this folder organization

## Important Notes

### GitHub Actions Configuration
⚠️ GitHub requires workflow files at `.github/workflows/` in the **project root**.

Do NOT move `.github/` folder. The correct structure is:
```
project-root/
├── .github/
│   └── workflows/
│       └── deploy.yml    ← GitHub Actions finds it here
├── deployment/
│   └── .github/
│       └── workflows/
│           └── deploy.yml ← Reference copy
```

### Azure Pipelines Configuration
✅ Azure Pipelines can read YAML files from any location.

The pipeline file location is: `deployment/azure-pipelines.yml`

## Quick Start

### Deploy with GitHub Actions
1. Update secrets in GitHub: `Settings → Secrets and variables → Actions`
2. Update function app name in `.github/workflows/deploy.yml`
3. Push to `main` branch → GitHub Actions triggers automatically

### Deploy with Azure Pipelines
1. Create Azure DevOps project and service connection
2. Update `deployment/azure-pipelines.yml` with app name and connection
3. Create new pipeline in Azure DevOps pointing to this file

### Manual Deployment
```bash
npm install
npm run test
func azure functionapp publish {YOUR_APP_NAME}
```

## Files to Create (Optional)

For a complete infrastructure-as-code setup, also create:

### `deployment/bicep/main.bicep`
Define Azure Function App, Storage Account, App Service Plan, etc.

### `deployment/scripts/deploy.sh` (Linux/Mac)
Automated deployment script using Azure CLI

### `deployment/scripts/deploy.ps1` (Windows)
PowerShell deployment script

### `deployment/config/dev.json`, `staging.json`, `prod.json`
Environment-specific configuration overrides

## Related Documentation

- [DEPLOYMENT.md](docs/DEPLOYMENT.md) — Full deployment guide
- [DEPLOYMENT_CHECKLIST.md](docs/DEPLOYMENT_CHECKLIST.md) — Quick reference
- [../README.md](../README.md) — Project overview
