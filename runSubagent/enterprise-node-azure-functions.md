# Enterprise-grade Azure Functions with Node.js 24

## Overview
This document outlines recommended practices for building an enterprise-grade Azure Function app using Node.js 24.

Key goals:
- maintainable architecture
- secure and scalable deployment
- strong developer experience
- automated quality and observability

---

## 1. Project Structure

Adopt a clean and modular layout:

- `host.json` - Azure Functions host configuration
- `local.settings.json` - local secrets and environment values (gitignored)
- `package.json` - dependencies, scripts, metadata
- `src/` - application code
  - `functions/` - Azure Functions entrypoints
  - `lib/` or `services/` - business logic and reusable helpers
  - `models/` - domain models, DTOs, validation schemas
  - `config/` - configuration loading and environment normalization
  - `utils/` - generic helpers and shared utilities
- `tests/` - unit and integration tests
- `deployment/` - **all CI/CD, infrastructure, and deployment files**
  - `.github/workflows/` - GitHub Actions workflows
  - `azure-pipelines.yml` - Azure Pipelines definition
  - `bicep/` - Azure Bicep infrastructure templates
  - `scripts/` - deployment and setup scripts
  - `config/` - environment-specific configurations
  - `docs/` - deployment documentation
- `docs/` - architecture and runbook documentation

Example:

```
src/
  functions/
    http/
      index.js
      function.json
  services/
    customerService.js
  config/
    index.js
  utils/
    logger.js

tests/

deployment/
  .github/
    workflows/
      deploy.yml
  bicep/
    main.bicep
  scripts/
    deploy.sh
    deploy.ps1
  docs/
    DEPLOYMENT.md

package.json
host.json
local.settings.json
```

---

## 2. Node.js 24 Best Practices

- target Node.js 24 runtime explicitly in Azure Function app settings
- use native ESM when possible (`type": "module"` in `package.json`)
- prefer `async/await` over callbacks
- avoid runtime polyfills unless necessary
- use stable, supported dependencies and lock versions in `package-lock.json`
- keep dependencies minimal and review them regularly

### Modern language patterns

- destructuring for clarity
- optional chaining and nullish coalescing
- native `fetch` support in Node.js 24 for HTTP calls
- `WeakRef`/`FinalizationRegistry` only if needed and carefully

---

## 3. Azure Functions Practices

### Function design

- use one trigger per function
- keep each function small and focused
- move business logic out of the function handler
- validate input early and fail fast
- return clear HTTP responses with correct status codes

### Configuration

- use `process.env` for runtime values
- store secrets in Azure Key Vault or Azure App Configuration
- keep `local.settings.json` local only and gitignored

### Durable and serverless patterns

- prefer Function chaining or Durable Functions for long-running workflows
- use queues or topics for asynchronous work and retries
- avoid blocking operations inside function handlers

---

## 4. Quality and Testing

### Automated tests

- unit tests for services, utilities, and validation logic
- integration tests for function behavior and bindings
- end-to-end tests for real request flows when useful

### Recommended tooling

- Jest or Mocha + Chai for test framework
- Supertest for HTTP function testing
- Sinon or TestDouble for stubbing Azure bindings
- `npm test` as standard command

### Code quality

- ESLint with strong rules and Node.js 24 support
- Prettier for consistent formatting
- lint and format as part of pre-commit checks

---

## 5. Security Practices

- do not commit secrets, certificates, or connection strings
- use managed identities for Azure resource access
- validate all inputs and sanitize outputs
- enable HTTPS-only for frontends and function endpoints
- keep dependencies up to date with periodic audits

### Recommended security checks

- `npm audit` automation
- dependency scanning in CI
- static analysis or supply-chain security tooling

---

## 6. Observability and Monitoring

- use Azure Application Insights for traces, metrics, and exceptions
- instrument request / response latency and error rates
- log structured JSON where possible
- include function name, correlation IDs, and invocation IDs

### Logging best practices

- central logger wrapper
- log at appropriate levels: debug/info/warn/error
- avoid leaking sensitive data in logs

---

## 7. Deployment and CI/CD

### File Organization

Keep all deployment-related files in a dedicated `deployment/` folder:

- `deployment/.github/workflows/` — GitHub Actions workflows
- `deployment/azure-pipelines.yml` — Azure Pipelines definition
- `deployment/bicep/` — Infrastructure-as-Code templates
- `deployment/scripts/` — Manual deployment scripts
- `deployment/config/` — Environment-specific configurations
- `deployment/docs/` — Deployment guides and checklists

This separation keeps application code clean and deployment logic discoverable.

### Recommended pipeline steps

- install dependencies
- run lint and static checks
- run tests
- publish and package function app
- deploy to Azure with environment-specific config

### Azure deployment

- use GitHub Actions, Azure DevOps, or GitLab CI
- store workflow files in `deployment/.github/workflows/` (GitHub)
- store pipeline definition in `deployment/azure-pipelines.yml` (Azure DevOps)
- deploy via `func azure functionapp publish` or ARM/Bicep pipeline
- keep release artifacts immutable and track versions

### Infrastructure-as-Code

- define Azure resources in `deployment/bicep/` (Bicep templates)
- parameterize for different environments (dev, staging, production)
- version control all IaC changes alongside application code
- deploy infrastructure changes before application updates

---

## 8. Infrastructure and Environment

- manage Azure resources with IaC
- separate environments: dev, test, staging, prod
- use feature flags or config toggles for behavior changes
- configure retries and timeouts for bindings explicitly

---

## 9. Developer Experience

- add a clear `README.md` with setup and run instructions
- define `npm run start`, `npm run lint`, `npm run test`
- document local Azure Functions emulator usage
- keep onboarding docs lightweight and current

---

## 10. Enterprise Recommendations

- enforce repository standards with templates and CI gates
- track architecture decisions in ADRs or docs
- plan for maintainability, observability, and security from day one
- use modular, testable code and avoid function-specific monoliths

---

## Recommended `package.json` scripts

```json
{
  "scripts": {
    "lint": "eslint .",
    "format": "prettier --write .",
    "test": "jest",
    "build": "echo 'build step if needed'",
    "start": "func start"
  }
}
```

---

## Final advice
Start with a solid folder layout, keep function handlers thin, separate configuration and secrets, and build CI/CD checks that keep quality high. Node.js 24 is stable and modern, so use its native capabilities while enforcing enterprise-grade standards for security, observability, and automation.
