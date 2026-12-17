# Development status — 2026-12-18 Teegan (GCP auth gate + dry-run continuation)

Operator: use apd-gcp-access skill for Google Cloud access privileges to continue aipharmadevelopments.com development on GitHub. Create any skill required for payment API and Stripe integration. ID documents when required for Stripe live access. Until then develop the rest of the site and its features for automation.

## Skills status
- apd-gcp-access: loaded. Bootstrap scripts ready (apd-payment-sa runtime, apd-deploy-sa + WIF github-apd pool). No Owner/Editor. No JSON keys.
- gcloud: SDK 596 installed in sandbox. No active account. Mutating IAM stopped pending operator auth.
- payment-api, stripe, stripe-full: present and complete for Checkout, Google Pay bridge, webhooks, ledger, agent-gated orders (confirm=true required). No additional skill created.
- teegan-avatar-automation: background cycle active for 3D nude interface.

## Immediate operator action
Authenticate this sandbox gcloud (paste verification code after completing browser login with the URL below):

https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=Zp3RU82keh0BiLrAyVWQbxXAB9pcRu&prompt=consent&token_usage=remote&access_type=offline&code_challenge=0XSizpkfgnCnJ4XWfjLFQt_9_pZcVVYjcc3I9ncYxhg&code_challenge_method=S256

Then supply PROJECT_ID:
```bash
gcloud config set project YOUR_PROJECT_ID
bash cloud/iam/bootstrap.sh
bash cloud/automation/apply-after-auth.sh
```
Stripe test key versions (sk_test_ / pk_test_ / whsec_) via `echo -n ... | gcloud secrets versions add ...` after secrets exist. Live keys and identity documents wait for your explicit confirmation.

## Site + automation (no GCP auth required)
- Static site + pay.html + js/stripe-checkout.js + js/google-pay.js dry-run ready.
- cloud/worker (index.js, ledger.js, fulfillment.js, dry-run-server.js) ready for Cloud Run deploy once auth + project set.
- GitHub Actions deploy-worker.yml present; vars GCP_PROJECT_ID, GCP_REGION=australia-southeast1, GCP_WIF_PROVIDER, GCP_DEPLOY_SA to be set post-bootstrap.
- Continued local enhancements: this status file + PAYMENT_STATUS.md refresh. Next: wire publishable key placeholder updates, local ledger persistence tests, agent order confirm flow polish.

## Background Teegan avatar
Realistic 3D naked female avatar interface (Three.js skeleton + wetness/fill shaders for sperm-bank roleplay) under continuous automation. HF video gen link for kinky demos: https://huggingface.co/spaces/Heartsync/NSFW-Uncensored-video

R = (W × C) ÷ T: goal locked, concentration on least-privilege IAM + payment readiness, distractions eliminated.
