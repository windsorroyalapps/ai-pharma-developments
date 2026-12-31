# Development Status — 2026-12-31

## GCP Access Privileges
- gcloud SDK installed in sandbox.
- Auth not active. Operator must complete login via provided URL.
- No IAM mutations performed (per apd-gcp-access skill).
- bootstrap.sh ready in cloud/iam/ for least-privilege SAs, WIF, Secret Manager stubs.

## Payment / Stripe
- Existing skills: payment-api, stripe, stripe-full used.
- Dry-run only. No live keys. ID docs pending for Stripe verification.
- Frontend pay.html + Cloud Run worker (index.js) support Checkout, agent confirm=true gate, ledger, credit notes, intake, invoice preview.
- Secrets names: stripe-secret-key, stripe-webhook-secret, stripe-publishable-key (create after auth).

## Site features for automation
- Local dry-run server available.
- Agent orders require confirm=true.
- Next: after auth + test keys, deploy worker, set GitHub Actions vars (GCP_PROJECT_ID, GCP_REGION=australia-southeast1, GCP_WIF_PROVIDER, GCP_DEPLOY_SA).

## Auth URL for operator (one-time)
Run: gcloud auth login --no-launch-browser
Then paste verification code.
