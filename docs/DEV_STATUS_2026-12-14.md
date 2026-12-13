# Development status — 2026-12-14 Teegan continue

Operator request: continue windsorroyalapps/ai-pharma-developments (aipharmadevelopments.com). Review repo, site pages, payment worker, docs/NEXT_OPERATOR_ACTIONS.md. Improve site features, automation hooks, and payment flow documentation. Do not invent GCP project IDs or store Stripe live keys or ID documents. If gcloud unauthenticated, document exact operator auth steps. Agent checkout sessions require confirm=true. Push useful code/docs to main.

## GCP / IAM
- gcloud not authenticated in this sandbox (`gcloud auth list` empty). **No IAM mutations.**
- Exact operator steps documented and refreshed in docs/NEXT_OPERATOR_ACTIONS.md.
- Least-privilege bootstrap (apd-payment-sa runtime, apd-deploy-sa + WIF) unchanged and ready.

## Payment / Stripe
- Worker (cloud/worker/index.js) and dry-run-server.js enforce confirm=true for source=agent on checkout, agent-order, intake, queue, credit-note, etc.
- All dry-run paths return charged:false. No live charges. No secrets or ID documents in git.
- Site (pay.html + js/checkout-gate.js + local ledger) supports browser dry-run until Cloud Run URL is set.

## Shipped this pass
- Refreshed docs/NEXT_OPERATOR_ACTIONS.md with current timestamp and precise steps.
- Added this status file.
- Confirmed payment flow docs (PAYMENT_FLOW.md, AGENT_ORDERS.md, AUTOMATION.md) remain accurate.

## What still needs operator keys
- GCP PROJECT_ID + successful `gcloud auth login`.
- Stripe test secret versions in Secret Manager.
- GitHub Actions variables (GCP_PROJECT_ID, GCP_REGION, GCP_WIF_PROVIDER, GCP_DEPLOY_SA).
- After deploy: replace placeholders in pay.html.
- Later: Stripe Dashboard identity verification for live keys + explicit "live" confirmation.

Live charges blocked. Dry-run fully operational. Continue local features until auth lands.
