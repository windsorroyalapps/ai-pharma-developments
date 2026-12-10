# Next operator actions — 2026-12-11 09:36 AEDT

## Immediate (required for GCP privileges)

1. On your machine run:
   ```
   gcloud auth login --no-launch-browser
   gcloud auth application-default login --no-launch-browser
   ```
2. Reply in chat with **PROJECT_ID only** (no codes, no keys, no ID docs).
3. Then:
   ```
   gcloud config set project PROJECT_ID
   gcloud config set compute/region australia-southeast1
   bash cloud/iam/bootstrap.sh
   bash cloud/automation/apply-after-auth.sh
   bash cloud/iam/print-github-vars.sh
   ```

Current auth URL (from this session):
https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=r1pzQi9OhEywnrUUSY82ANXiX8XuCP&prompt=consent&token_usage=remote&access_type=offline&code_challenge=d_Jb6FTRVf-Kuabn_nqgSkL0kS2emxciu__Erm0IV38&code_challenge_method=S256

## After bootstrap

- Paste **test** Stripe keys only (as secret versions; never commit):
  ```
  echo -n sk_test_... | gcloud secrets versions add stripe-secret-key --data-file=-
  echo -n whsec_... | gcloud secrets versions add stripe-webhook-secret --data-file=-
  echo -n pk_test_... | gcloud secrets versions add stripe-publishable-key --data-file=-
  ```
- Set GitHub Actions repository variables from print-github-vars.sh output:
  - GCP_PROJECT_ID
  - GCP_REGION = australia-southeast1
  - GCP_WIF_PROVIDER
  - GCP_DEPLOY_SA
- Deploy worker (or push under cloud/worker/** to trigger deploy-worker.yml once vars exist).
- Update `window.CREATE_CHECKOUT_SESSION_URL` and `window.STRIPE_PUBLISHABLE_KEY` in pay.html.

## Stripe live (later)

- Complete identity verification in Stripe Dashboard (you will supply ID documents there).
- Only after verification + explicit operator "live" confirmation switch to live keys and set STRIPE_LIVE_OK=1.

## Recheck

Next recheck: 2026-12-11 10:36 AEDT. Sandbox has no credentialed gcloud account — IAM mutations blocked. Dry-run support queue endpoint added (POST /support, confirm=true gate for agents, ledger only, charged:false). Live charges remain blocked until operator says live.
