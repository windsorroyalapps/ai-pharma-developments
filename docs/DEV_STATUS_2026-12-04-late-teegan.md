# DEV STATUS 2026-12-04 late — Teegan continue cycle

## Goal
Continue windsorroyalapps/ai-pharma-developments. Small dry-run site features only. No live Stripe keys, no gcloud auth required for these changes.

## Changes this cycle
- Updated js/readiness.js checked_at to 2026-12-04T10:22:00+11:00.
- Added TEST MODE ONLY banner to pay.html (visible reminder: no live charges, confirm=true required for agents).
- Added tools/blocker-summary.js: pure local Node script that prints current blockers as JSON. No network, no secrets.

## Blockers (unchanged)
- gcloud auth: SDK present, gcloud auth list empty, project unset. IAM not mutated. Do not invent PROJECT_ID.
- GitHub Actions vars: GCP_PROJECT_ID, GCP_REGION, GCP_WIF_PROVIDER, GCP_DEPLOY_SA unset.
- Secret Manager: stripe-secret-key, stripe-webhook-secret, stripe-publishable-key (test keys only) not yet versioned.
- Live charges blocked until Stripe identity verification + explicit operator "live".

## Rules observed
- Agent checkout requires confirm=true (enforced in dry-run-server, checkout-gate, etc.).
- Never store secrets or ID documents.
- Do not grant Owner or Editor to runtime SA.
- Region australia-southeast1.

## Next
Operator runs gcloud auth login --no-launch-browser, replies with PROJECT_ID only, then bootstrap.sh + apply-after-auth.sh. Paste test keys into Secret Manager. Set GitHub vars. Then Cloud Run deploy becomes possible.
