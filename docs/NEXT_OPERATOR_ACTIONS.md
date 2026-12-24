# Next operator actions — 2026-12-24 22:38 UTC

## Immediate (required for GCP privileges)

Sandbox gcloud is unauthenticated (SDK 596.0.2 present, auth list empty). No IAM mutations performed. Exact operator steps:

1. On a machine you control:
   ```bash
   gcloud auth login --no-launch-browser
   gcloud auth application-default login --no-launch-browser
   ```
   Complete the browser flow and paste the verification code when prompted.

2. Reply in chat with **PROJECT_ID only** (no codes, no keys, no ID documents).

3. Then run:
   ```bash
   gcloud config set project PROJECT_ID
   gcloud config set compute/region australia-southeast1
   bash cloud/iam/bootstrap.sh
   bash cloud/automation/apply-after-auth.sh
   bash cloud/iam/print-github-vars.sh
   ```

## After bootstrap

- Paste **test** Stripe keys only (as secret versions; never commit):
  ```bash
  echo -n sk_test_... | gcloud secrets versions add stripe-secret-key --data-file=-
  echo -n whsec_... | gcloud secrets versions add stripe-webhook-secret --data-file=-
  echo -n pk_test_... | gcloud secrets versions add stripe-publishable-key --data-file=-
  ```
  Or use `bash cloud/iam/add-test-secrets.sh` after keys are available in the environment.

- Set GitHub Actions repository variables from print-github-vars.sh output:
  - GCP_PROJECT_ID
  - GCP_REGION = australia-southeast1
  - GCP_WIF_PROVIDER
  - GCP_DEPLOY_SA

- Deploy worker (push under cloud/worker/** once vars exist, or manual `gcloud run deploy`).

- Update in pay.html:
  - `window.CREATE_CHECKOUT_SESSION_URL` to the Cloud Run URL + `/create-checkout-session`
  - `window.STRIPE_PUBLISHABLE_KEY` to the test pk_

## Stripe live (later)

- Complete identity verification in Stripe Dashboard (you supply ID documents there only).
- Only after verification + explicit operator "live" confirmation switch to live keys and set STRIPE_LIVE_OK=1 on the worker.

## This cycle (2026-12-24 Teegan)

- Refreshed `js/readiness.js` checked_at + blockers (SDK version, no auth).
- Refreshed `cloud/worker/dry-run-server.js` health_cycle note; support queue, ledger, confirm=true gate unchanged and active.
- Agent orders still require confirm=true. Live charges remain blocked.

## Recheck

Next recheck: after operator auth (or next hourly cycle). Sandbox has no credentialed gcloud account — IAM mutations blocked. Agent checkout sessions require confirm=true. Live charges remain blocked until operator says live. Dry-run paths (site ledger, dry-run-server.js health/readiness/support queue, process-queue.js, consult intake fallback) are fully usable now.
