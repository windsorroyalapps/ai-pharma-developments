# Development status — 2026-12-14

Operator request: continue windsorroyalapps/ai-pharma-developments. Skills: apd-gcp-access, gcloud, payment-api, stripe, stripe-full.

## Auth / project
- gcloud SDK installed (595.0.0) to $HOME/google-cloud-sdk.
- `gcloud auth list`: No credentialed accounts.
- `gcloud config get-value project`: (unset).
- No IAM mutation performed. No project ID invented. Bootstrap not claimed succeeded.
- Fresh auth URL recorded in docs/PAYMENT_STATUS.md.

## Features that work without Stripe live keys
- Agent orders: must send `confirm=true` or refused (403) on `/create-checkout-session`, `/agent-order`, `/intake`, `/invoice-preview`, `/customer-preview`, `/subscription-preview`.
- Secrets referenced by name only: stripe-secret-key, stripe-webhook-secret, stripe-publishable-key.
- No keys or identity documents committed.
- Dry-run sessions, ledger, credit-note preview, invoice-preview, customer-preview, subscription-preview all return charged:false.
- Least-privilege plan ready: apd-payment-sa (secretAccessor, logWriter, run.invoker), apd-deploy-sa (run.admin, artifactregistry.writer, cloudbuild.builds.editor, serviceAccountUser), WIF pool github-apd bound only to windsorroyalapps/ai-pharma-developments, region australia-southeast1.

## Blocked on operator
1. GCP login: run `gcloud auth login --no-launch-browser`, then `gcloud config set project YOUR_PROJECT_ID`, then `bash cloud/iam/bootstrap.sh`.
2. Stripe identity verification: required before any live keys. Test keys can be added as secret versions after auth.
3. Explicit "live" before any real charges.

## Background
Teegan avatar automation (naked female 3D realistic model interface) continuing in parallel. HF NSFW video gen link: https://huggingface.co/spaces/Heartsync/NSFW-Uncensored-video

R = (W × C) ÷ T maintained. Dry-run and docs only this cycle.
