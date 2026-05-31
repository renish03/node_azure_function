# Deployment Folder Structure

A dedicated deployment folder keeps CI/CD, infrastructure, and deployment configurations organized and separated from application code.

## Recommended Structure

```
deployment/
  ├── .github/
  │   └── workflows/
  │       ├── deploy.yml                 # GitHub Actions workflow
  │       └── test.yml                   # Test-only workflow (optional)
  │
  ├── azure-pipelines.yml                # Azure Pipelines definition
  │
  ├── bicep/                             # Infrastructure-as-Code
  │   ├── main.bicep
  │   ├── function-app.bicep
  │   ├── storage.bicep
  │   └── variables.bicep
  │
  ├── scripts/
  │   ├── deploy.sh                      # Manual deployment script (Linux/Mac)
  │   ├── deploy.ps1                     # Manual deployment script (Windows)
  │   ├── setup-secrets.sh               # Setup secrets in GitHub/Azure DevOps
  │   └── rollback.sh                    # Rollback script
  │
  ├── docker/
  │   └── Dockerfile                     # Container image for Azure Functions
  │
  ├── config/
  │   ├── dev.json                       # Dev environment config
  │   ├── staging.json                   # Staging environment config
  │   └── prod.json                      # Production environment config
  │
  └── docs/
      ├── DEPLOYMENT.md                  # Deployment instructions
      ├── DEPLOYMENT_CHECKLIST.md        # Checklist
      └── TROUBLESHOOTING.md             # Troubleshooting guide
```

## Benefits

✅ **Separation of Concerns** — Deployment logic separate from application code  
✅ **Easy Discovery** — All deployment files in one place  
✅ **Scalability** — Easy to add new environments or deployment methods  
✅ **Security** — Clear location for secrets and sensitive configs  
✅ **Versioning** — Track infrastructure changes alongside code  

## File Organization

### CI/CD Workflows
- `.github/workflows/deploy.yml` — GitHub Actions deployment workflow
- `azure-pipelines.yml` — Azure Pipelines multi-stage pipeline

### Infrastructure
- `bicep/` — Azure Bicep templates for infrastructure-as-code
  - Define Function App, Storage, Key Vault, App Insights, etc.
  - Parameterized for dev/staging/prod environments

### Manual Deployment Scripts
- `deploy.sh` — Bash script for Linux/Mac
- `deploy.ps1` — PowerShell script for Windows
- `setup-secrets.sh` — Configure GitHub/Azure DevOps secrets

### Configuration
- Environment-specific JSON files
- Override values for dev/staging/production
- Loaded during deployment

### Documentation
- Comprehensive deployment guides
- Checklist for first-time setup
- Troubleshooting common issues

---

## Updated Root Structure

```
azure-function-project/
├── src/                          # Application code
│   ├── functions/
│   ├── services/
│   ├── config/
│   └── utils/
├── tests/                        # Test suite
├── deployment/                   # NEW: All deployment files
│   ├── .github/workflows/
│   ├── bicep/
│   ├── scripts/
│   ├── docs/
│   └── config/
├── package.json
├── README.md
└── local-server.js
```

## Usage Examples

### GitHub Actions (new location)
```
deployment/.github/workflows/deploy.yml
```

### Azure Pipelines (new location)
```
deployment/azure-pipelines.yml
```

### Manual Deployment
```bash
cd deployment/scripts
chmod +x deploy.sh
./deploy.sh --environment production
```

### Infrastructure Deployment
```bash
cd deployment/bicep
az deployment group create \
  --resource-group myResourceGroup \
  --template-file main.bicep \
  --parameters variables.bicep
```

---

## Recommendation for This Project

**Move these files to `deployment/` folder:**

1. Current: `.github/workflows/deploy.yml` → `deployment/.github/workflows/deploy.yml`
2. Current: `azure-pipelines.yml` → `deployment/azure-pipelines.yml`
3. Current: `DEPLOYMENT.md` → `deployment/docs/DEPLOYMENT.md`
4. Current: `DEPLOYMENT_CHECKLIST.md` → `deployment/docs/DEPLOYMENT_CHECKLIST.md`

**Create in `deployment/` folder:**

1. `bicep/main.bicep` — Infrastructure template
2. `scripts/deploy.sh` & `scripts/deploy.ps1` — Manual deployment
3. `config/dev.json`, `config/staging.json`, `config/prod.json` — Environment configs
4. `deployment/docs/TROUBLESHOOTING.md` — Common issues & fixes

---

## GitHub Actions Update

When moving to `deployment/.github/workflows/`, GitHub will automatically detect workflows from the nested location:

```
deployment/.github/workflows/deploy.yml  ✅ Works!
```

GitHub Actions scans this path for workflow files.

---

## Next Steps

1. ✅ Create `deployment/` folder structure
2. ✅ Move workflow files to `deployment/.github/workflows/`
3. ✅ Move pipeline file to `deployment/azure-pipelines.yml`
4. ✅ Create Bicep templates in `deployment/bicep/`
5. ✅ Create manual deployment scripts in `deployment/scripts/`
6. ✅ Move documentation to `deployment/docs/`
