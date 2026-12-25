# EasyBuy NG

A mobile-friendly Nigerian fintech website demo built with plain HTML, CSS and JavaScript. It includes a polished public homepage, service previews, wallet and transaction-history mockups, currency display preferences, customer support, and an admin workspace notice.

**Demo only:** sign-in, registration, wallet funding, and payments are disabled. The site has no personal or payment data entry fields, backend, or real transactions.

## Run locally

Open `index.html` in a browser, or serve the project directory with any static web server. No package installation or build step is required.

## GitHub Pages deployment

This is a static frontend and can be hosted on GitHub Pages. After pushing the project to a public GitHub repository:

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and the `/ (root)` folder, then save.
3. Wait for the deployment and open the site URL shown in the Pages settings.

Use HTTPS (enabled by default for GitHub Pages). GitHub Pages only hosts static files; it is not a backend or a secure place to store secrets. This public repository and published demo should contain no credentials or customer data.

## Current prototype boundaries

This demo intentionally has **no authentication, account-entry forms, wallet funding, checkout, payment, supplier, FX-rate, transaction-history, or admin integrations**. It has no fields for personal or payment details and never shows a successful payment or creates a transaction. The currency selector changes the display preference and currency label only; it does not perform an exchange-rate conversion. Provider and service choices are illustrative, not confirmation of live coverage or availability.

Do not use this frontend to collect real customer information or take payments until the backend and integrations have been implemented and reviewed.

## A simple path to production

Keep the static site as a presentation layer and put all privileged work behind a separately deployed HTTPS API. A modest production setup can use one small application service, a managed relational database, and a payment/supplier provider. Keep provider and payment credentials in the backend's secret manager/environment, never in this repository or browser JavaScript.

Suggested API boundaries:

- `POST /v1/auth/register`, `POST /v1/auth/login`, `POST /v1/auth/logout`, and `GET /v1/me` for server-validated identity and sessions.
- `GET /v1/catalog` for provider availability, plans, and server-sourced prices.
- `POST /v1/orders` to validate a request and create a pending order; `GET /v1/orders` and `GET /v1/orders/{id}` for the signed-in customer's history and status.
- `GET /v1/wallet` and `POST /v1/wallet/funding-intents` for account-scoped balances and payment initiation. Credit a wallet only after verifying a signed provider webhook server-side.
- `GET /v1/admin/...` on separate role-protected endpoints for operational reporting and support tasks.

Before handling real funds or personal data, implement password hashing using a well-reviewed library, secure cookie-based sessions or a vetted identity provider, CSRF protection where applicable, strict input validation, authorization checks on every account and admin resource, rate limiting, audit logs, request idempotency, webhook signature verification, and TLS. Treat payment/supplier responses as untrusted. Never put secret keys in the frontend, trust a client-side success redirect, or mark an order paid from a browser request.

Configure real suppliers, payment providers, FX rates, and service terms separately for each environment. Test pending, failed, duplicate, delayed and reversed provider events before enabling purchases. Show users an order as completed only after the backend has independently verified the provider's result.

## Project files

- `index.html` — semantic page structure and dialogs
- `styles.css` — responsive blue, white and navy design
- `app.js` — small client-side interactions; no network calls or data persistence
