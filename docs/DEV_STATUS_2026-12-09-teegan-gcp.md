# DEV STATUS 2026-12-09 — Teegan GCP Access & Site Automation

## Goal alignment (W)
Continue least-privilege GCP privileges for aipharmadevelopments.com and payment worker. Skills for Stripe / payment API already present. Live Stripe blocked pending operator ID verification.

## Current sandbox status
- Google Cloud SDK installed (PATH updated).
- `gcloud auth list` empty. Project unset.
- No IAM mutation performed (apd-gcp-access skill forbids until authenticated).

## Operator auth (required next)
Run on a machine you control:
```bash
gcloud auth login --no-launch-browser
gcloud auth application-default login --no-launch-browser
gcloud config set project YOUR_PROJECT_ID
gcloud config set compute/region australia-southeast1
bash cloud/iam/bootstrap.sh
bash cloud/automation/apply-after-auth.sh
bash cloud/iam/print-github-vars.sh
```

Fresh login URL (expires; regenerate if needed):
https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=ViDlE64YgIh5ssnP4ALNmoGFmD11Wn&prompt=consent&token_usage=remote&access_type=offline&code_challenge=VG5Z44tuFyEWrjBz0sRTpunkIXdWYnBQd0zXLEOJwco&code_challenge_method=S256

Paste verification code back or provide PROJECT_ID after login.

## Privileges (post-auth via bootstrap.sh)
- Runtime SA `apd-payment-sa`: secretmanager.secretAccessor, logging.logWriter, run.invoker + secret-level on stripe-* secrets
- Deploy SA `apd-deploy-sa`: run.admin, artifactregistry.writer, cloudbuild.builds.editor, iam.serviceAccountUser + WIF github-apd bound to windsorroyalapps/ai-pharma-developments
- Secrets names only: stripe-secret-key, stripe-webhook-secret, stripe-publishable-key (add test versions only; live waits for Stripe identity verification)
- Region: australia-southeast1
- No Owner/Editor, no JSON keys in git, no ID documents stored

## Skills present (no new skills required)
- apd-gcp-access (this workflow)
- gcloud
- payment-api
- stripe
- stripe-full
Agent rule: any agent-created Checkout Session must send confirm=true. Refuse otherwise.

## Site features ready (no GCP required)
- Full static site at aipharmadevelopments.com
- pay.html with local dry-run, confirm=true gate, localStorage ledger, Stripe Checkout + Google Pay placeholders
- automation.html with dry-run previews (customer, subscription, credit-note, gate tester, health)
- cloud/worker/dry-run-server.js and index.js (dry-run until keys + deploy)
- Local tools for queue, ledger summary, agent-order dry-run
- Docs: AUTOMATION.md, AGENT_ORDERS.md, PRIVILEGES.md

## After auth + test keys
1. Deploy worker to Cloud Run
2. Set GitHub Actions vars: GCP_PROJECT_ID, GCP_REGION, GCP_WIF_PROVIDER, GCP_DEPLOY_SA
3. Update window.CREATE_CHECKOUT_SESSION_URL and STRIPE_PUBLISHABLE_KEY in pay.html
4. Test with 4242 4242 4242 4242
5. Live keys only after explicit confirmation + Stripe ID verification

R = (W × C) ÷ T maximized: auth is the sole remaining blocker for GCP privileges and live payment path. Site automation continues in dry-run.
