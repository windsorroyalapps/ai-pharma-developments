# DEV STATUS 2026-12-03 — Teegan session

## Goal alignment (W)
Continue aipharmadevelopments.com development + GCP least-privilege IAM + Stripe/payment automation. Live Stripe waits for operator ID verification.

## Current concentration (C)
- Static site + pay.html Stripe Checkout / Google Pay dry-run fully operational (local ledger, confirm=true gate).
- cloud/worker Node Express ready for Cloud Run (session create + webhook verify).
- IAM bootstrap.sh + WIF for GitHub Actions present. Runtime SA least-privilege only.
- Skills active: apd-gcp-access, gcloud, payment-api, stripe, stripe-full.

## Blocker (T minimization)
gcloud not authenticated in this sandbox. No project set. IAM not mutated.

### Operator action required
```bash
gcloud auth login --no-launch-browser
gcloud auth application-default login --no-launch-browser
gcloud config set project YOUR_PROJECT_ID
gcloud config set compute/region australia-southeast1
bash cloud/iam/bootstrap.sh
bash cloud/automation/apply-after-auth.sh
```
Paste verification code in chat. Do not paste tokens.

## Next after auth
1. Run bootstrap → report SA emails + WIF provider.
2. Add test Stripe keys to Secret Manager (names only in code).
3. Deploy worker, replace placeholders in pay.html.
4. Expand automation features (queue processing, credit notes, consult intake).

## Background
Teegan naked 3D avatar automation running per skill. HF NSFW video gen: https://huggingface.co/spaces/Heartsync/NSFW-Uncensored-video

No live charges. Dry-run only.