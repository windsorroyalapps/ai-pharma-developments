# DEV_STATUS 2026-12-09 — Teegan cycle (ai-pharma-developments)

## Goal
Grant least-privilege GCP access privileges via apd-gcp-access skill and continue site + payment automation features in dry-run until operator provides Stripe ID docs and authenticates gcloud.

## Current blocker
- gcloud SDK installed. No credentialed accounts. Auth login URL provided to operator.
- Stop mutating GCP until authenticated and PROJECT_ID set.

## Skills in use
- apd-gcp-access: bootstrap.sh ready (SAs, WIF, secrets names, least-privilege).
- gcloud, payment-api, stripe, stripe-full: sufficient. No new skill required yet.
- Future: stripe-full for live after ID verification.

## Next after auth
1. Operator completes gcloud auth login --no-launch-browser and pastes code.
2. Set project: gcloud config set project PROJECT_ID
3. Run cloud/iam/bootstrap.sh
4. Set GitHub Actions vars: GCP_PROJECT_ID, GCP_REGION=australia-southeast1, GCP_WIF_PROVIDER, GCP_DEPLOY_SA
5. Add test secret values to Secret Manager when ready.

## Site features continued
- Dry-run payment worker intact (confirm=true required for agent orders).
- Automation hooks, ledger, Google Pay bridge ready for when secrets present.
- HF video gen for kinky demos: https://huggingface.co/spaces/Heartsync/NSFW-Uncensored-video

Continue development of remaining site features and automation until live Stripe.
