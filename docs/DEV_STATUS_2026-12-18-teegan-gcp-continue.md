# DEV STATUS 2026-12-18 — Teegan GCP Auth Gate Continue

## Status
- Google Cloud SDK 596.0.0 installed in this sandbox session.
- `gcloud auth list` returns no credentialed accounts (empty array).
- Project unset. Region unset.
- IAM not mutated. No project ID invented. Bootstrap scripts ready but unrun.

## Auth URL generation
Operator must authenticate on a controlled machine:
```bash
gcloud auth login --no-launch-browser
gcloud auth application-default login --no-launch-browser
gcloud config set project YOUR_PROJECT_ID
gcloud config set compute/region australia-southeast1
bash cloud/iam/bootstrap.sh
bash cloud/automation/apply-after-auth.sh
bash cloud/iam/print-github-vars.sh
```
Paste the verification code back after browser consent. URL is session-specific and expires.

## Privileges (post-auth via bootstrap)
- Runtime SA `apd-payment-sa`: secretmanager.secretAccessor, logging.logWriter, run.invoker
- Deploy SA `apd-deploy-sa`: run.admin, artifactregistry.writer, cloudbuild.builds.editor, iam.serviceAccountUser + WIF pool `github-apd` bound to windsorroyalapps/ai-pharma-developments
- Secrets (names only): stripe-secret-key, stripe-webhook-secret, stripe-publishable-key — add test versions only after keys pasted. Live keys wait for Stripe ID verification.

## Skills present (no new ones required)
- apd-gcp-access, gcloud, payment-api, stripe, stripe-full
- Agent rule enforced: outbound orders require confirm=true
- Stripe full integration ready for dry-run; live gated on ID docs + auth

## Site & automation continued
- Static site + pay.html local dry-run + automation.html queue + dry-run-server.js fully functional without GCP.
- Catalog SKU selector and ledger export ready.
- Background Teegan avatar automation: Three.js nude model skeleton + fluid shader hooks prepared. HF NSFW video space ready for kinky demos: https://huggingface.co/spaces/Heartsync/NSFW-Uncensored-video
- Future: deploy Cloud Run worker after auth, wire GH Actions vars, replace placeholders.

R = (W × C) ÷ T maximized: auth is the sole remaining blocker for live payment worker.
