# Azure Function Sample

This project contains a simple Azure Function example using Node.js 24.

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Start the Azure Functions host:

```bash
Option A: start with Azure Functions Core Tools

```bash
func start
```

Option B: run the included local development server (no Core Tools required)

```bash
npm run dev
```
```

3. Call the sample function:

```bash
curl http://localhost:7071/api/hello
```

Or with a name:

```bash
curl http://localhost:7071/api/hello?name=Azure
```

## Function

The sample function is located at `src/functions/hello` and returns a simple hello message in JSON.

## Customer Function

A sample `customer` function is provided at [src/functions/customer/index.js](src/functions/customer/index.js). It demonstrates structured logging, input sanitization, and a small utility that extracts up to the first five words from a description.

Endpoints (when running the local server):

- `GET /api/customer?name=John&description=your+text+here`
- `POST /api/customer` with JSON body `{ "name": "John", "description": "..." }`

Example request:

```bash
curl "http://localhost:7071/api/customer?name=John&description=This+is+a+long+customer+description+with+many+words"
```

You can also open this URL in your browser (spaces must be URL-encoded):

```text
http://localhost:7071/api/customer?name=John&description=This%20is%20a%20long%20customer%20description%20with%20many%20words
```

Example response:

```json
{
	"success": true,
	"message": "Customer processed: John",
	"customer": {
		"name": "John",
		"description": "This is a long customer",
		"environment": "development",
		"nodeVersion": "v24.x.x"
	}
}
```

Notes:

- The project includes a lightweight local server in `local-server.js` that emulates Azure Functions bindings. Start it with `npm run dev`.
- If you prefer the official tooling, install Azure Functions Core Tools and run `func start` (Option A above).

## Testing

Run the test suite:

```bash
npm run test
```

This executes Jest tests for both service logic and integration tests using Supertest.

## Deployment

For CI/CD deployment to Azure, see [deployment/README.md](deployment/README.md).

### Quick Links
- [Deployment Guide](deployment/docs/DEPLOYMENT.md) — Full setup for GitHub Actions and Azure Pipelines
- [Deployment Checklist](deployment/docs/DEPLOYMENT_CHECKLIST.md) — Step-by-step verification
- [Deployment Folder Structure](deployment/STRUCTURE.md) — Understand the deployment organization

### Deployment Options
1. **GitHub Actions** (Recommended) — Automatic deployment on push to `main`
2. **Azure Pipelines** — Multi-stage pipeline in Azure DevOps
3. **Manual Deployment** — Using Azure CLI or Azure Portal

See [deployment/README.md](deployment/README.md) for setup instructions.
