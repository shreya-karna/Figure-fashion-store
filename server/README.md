# Figure Fashion Store API

## Setup

1. Install Node.js (18 or newer) and MongoDB Atlas or a local MongoDB instance.
2. From this directory, install dependencies:

```bash
npm install
```

3. Copy `.env.example` to `.env` and replace the MongoDB URI with your private connection string. Set `CLIENT_ORIGIN` to the exact frontend origin, for example `http://localhost:5173` during local development.
4. Start the API:

```bash
npm run dev
```

The API listens on port `5000` by default.

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/health` | API and database status |
| POST | `/api/newsletter` | Subscribe using JSON `{ "email": "you@example.com" }` |

## Security notes

- Keep `.env` private; never commit database credentials or production secrets.
- Configure `CLIENT_ORIGIN` with exact trusted origins separated by commas. Do not use `*`.
- Helmet sets standard HTTP security headers; JSON bodies are limited to 10 KB.
- Newsletter submissions are rate-limited and email addresses are not returned in API responses.
- Use HTTPS and a restricted MongoDB database user in production. Restrict the database network allowlist to trusted infrastructure.
- The health endpoint reports database connectivity but does not expose connection details.

## Current scope

This API currently provides the health check and newsletter signup only. Product, account, order, and payment APIs have not been implemented.