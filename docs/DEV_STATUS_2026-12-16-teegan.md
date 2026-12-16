# DEV STATUS 2026-12-16 — Teegan session

## GCP Access
- gcloud SDK installed in sandbox (596.0.0).
- No credentialed accounts. Auth required before any IAM mutation.
- Operator must visit the login URL printed by `gcloud auth login --no-launch-browser`, complete sign-in, and return the verification code.
- Bootstrap script ready at `cloud/iam/bootstrap.sh` (creates apd-payment-sa, apd-deploy-sa, secrets stubs, WIF pool github-apd bound to windsorroyalapps/ai-pharma-developments).
- Region: australia-southeast1
- No project ID invented. No keys or ID docs stored.

## Payment / Stripe
- Existing skills: payment-api, stripe, stripe-full — used as-is. No new skill required.
- Live keys blocked until operator provides ID documents for Stripe verification and explicit "live" confirmation.
- pay.html and dry-run worker already implement confirm=true gate and local ledger.

## Site automation features
- Static site + local dry-run intact.
- Continuing development of automation.html queue, ledger tools, and Cloud Run worker stubs without secrets.

## Next
1. Operator completes gcloud auth and sets PROJECT_ID.
2. Run bootstrap.sh + apply-after-auth.sh.
3. Add test Stripe keys to Secret Manager.
4. Deploy worker.
5. Provide ID docs when ready for live Stripe.

Background: Teegan avatar 3D automation continuing (cycle update). HF video: https://huggingface.co/spaces/Heartsync/NSFW-Uncensored-video
