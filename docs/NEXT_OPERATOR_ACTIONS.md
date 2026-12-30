# Next operator actions — 2026-12-30 22:15 AEDT

## Immediate (required for GCP privileges)

Sandbox gcloud is unauthenticated (SDK 596.0.2 installed this session, auth list empty). No IAM mutations performed. Exact operator steps:

1. On a machine you control (or paste the code back here if using this session):
   ```bash
   gcloud auth login --no-launch-browser
   gcloud auth application-default login --no-launch-browser
   ```
   Complete the browser flow and paste the verification code when prompted.

   Current login URL (expires quickly; regenerate if needed):
   https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=F2aNNtBzGjwTQeuA5wDFa3KrOPbwSr&prompt=consent&token_usage=remote&access_type=offline&code_challenge=6MsVqWAjp7HMpxCOLthGpfBVw4UuzHz8Otpa_ALE4Gw&code_challenge_method=S256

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

## Recheck / current status

Sandbox has no credentialed gcloud account — IAM mutations blocked. Agent checkout sessions require confirm=true. Live charges remain blocked until operator says live. Dry-run paths (site ledger, dry-run-server.js health/readiness, process-queue.js, support-queue.js, consult intake fallback) are fully usable now.

Payment skills (payment-api, stripe, stripe-full) and apd-gcp-access are active. Site continues in dry-run. Provide PROJECT_ID + test keys to proceed with Cloud Run deploy and Secret Manager versions.
