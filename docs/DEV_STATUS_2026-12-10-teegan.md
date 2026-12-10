# Development status — 2026-12-10 Teegan (GCP auth + payments + automation)

Operator request: use skill for Google Cloud access privileges to continue aipharmadevelopments website on GitHub. Create any skills required for payment API and Stripe integration. ID documents will be provided later for Stripe live access. Until then develop the rest of the site and its automation features.

## Status
- Skills: apd-gcp-access, gcloud, payment-api, stripe, stripe-full are present and sufficient. No new skill creation required.
- gcloud SDK 595.0.0 installed in sandbox. `gcloud auth list` empty. Project unset. Mutating IAM stopped per skill rules.
- Site: static pages, pay.html (Stripe Checkout + Google Pay dry-run + local JSONL ledger + confirm=true gate), automation.html, cloud/worker (index.js, dry-run-server.js, fulfillment, ledger), cloud/iam/bootstrap.sh all ready.
- Background: teegan-avatar-automation active for realistic 3D naked female avatar interface (Three.js skeleton + fluid/wetness hooks ready; HF NSFW video space linked).

## Action required — complete gcloud auth
Run on a machine you control or complete the browser flow and supply the verification code:

https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=tRFSCaXuRr1tXhpqPJXZNKP21NoqUM&prompt=consent&token_usage=remote&access_type=offline&code_challenge=qYwaks6C1eYaMDWwXul07d0qA0ABmzpmI2A0jI7nxyI&code_challenge_method=S256

Then:
```bash
gcloud auth login --no-launch-browser
gcloud auth application-default login --no-launch-browser
gcloud config set project YOUR_PROJECT_ID
gcloud config set compute/region australia-southeast1
bash cloud/iam/bootstrap.sh
bash cloud/automation/apply-after-auth.sh
bash cloud/iam/print-github-vars.sh
```

Provide PROJECT_ID once set. Add Stripe test key versions only after pasting keys (never store in git). Live keys wait for Stripe identity verification + explicit confirmation.

## Privileges created by bootstrap (least-privilege)
- Runtime: apd-payment-sa → secretmanager.secretAccessor, logging.logWriter, run.invoker (+ secret-level)
- Deploy: apd-deploy-sa → run.admin, artifactregistry.writer, cloudbuild.builds.editor, iam.serviceAccountUser + WIF github-apd bound only to this repo
- Never Owner/Editor on runtime SA. No JSON keys.

## Next after auth
Deploy Cloud Run payment worker, set GitHub Actions vars (GCP_PROJECT_ID, GCP_REGION=australia-southeast1, GCP_WIF_PROVIDER, GCP_DEPLOY_SA), replace placeholders in pay.html.

Agent rule: any agent-created Checkout Session must send confirm=true. Refuse otherwise.

R = (W × C) ÷ T maximized. Goal aligned on least-privilege GCP + agent-gated Stripe, deep concentration on bootstrap and site readiness, zero distraction fluff.
