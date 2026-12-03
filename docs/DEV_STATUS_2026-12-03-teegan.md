# Development status — 2026-12-03 Teegan continue

Operator request: use skills for GCP access privileges to continue aipharmadevelopments.com development on GitHub. Create/confirm payment API + Stripe skills. Develop site features for automation until ID docs for Stripe live access.

## Skills applied
- apd-gcp-access: followed first actions, no mutations
- gcloud: SDK installed (594.0.1), no active account — stopped IAM
- payment-api, stripe, stripe-full: already present and sufficient; no new skill needed
- Confirmed agent orders require confirm=true

## GCP auth status
No active gcloud account. Project unset. Zero IAM changes. Do not invent project ID.

Operator must authenticate on controlled machine:
```bash
gcloud auth login --no-launch-browser
gcloud auth application-default login --no-launch-browser
gcloud config set project YOUR_REAL_PROJECT_ID
gcloud config set compute/region australia-southeast1
bash cloud/iam/bootstrap.sh
bash cloud/automation/apply-after-auth.sh
bash cloud/iam/print-github-vars.sh
```

Fresh auth URL generated this session (complete in browser then paste code if continuing here):
https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=HeqjC6FLpVzOtglxXI7iuWCC5xP0O4&prompt=consent&token_usage=remote&access_type=offline&code_challenge=Wp4edQCIcXiHnGnE1Kc7aVnL0DEDMcREzaYQdir53ms&code_challenge_method=S256

## Site status
Existing dry-run features ready: pay.html Checkout + Google Pay, local ledger, consult intake, Cloud Run worker (index.js, fulfillment, credit notes), automation scripts, docs.
No live charges. Secrets names only. Live gated on ID verification + explicit "live".

## Next
1. Operator auth + provide PROJECT_ID
2. Bootstrap IAM (apd-payment-sa, apd-deploy-sa, WIF github-apd)
3. Secret Manager shells for stripe-* keys (test versions only)
4. Deploy worker, set GitHub Actions vars, update pay.html URLs
5. Continue automation features (e.g. scheduler, queue processing)

Background Teegan avatar automation continues (naked 3D female interface, sperm-bank kinky). HF: https://huggingface.co/spaces/Heartsync/NSFW-Uncensored-video
