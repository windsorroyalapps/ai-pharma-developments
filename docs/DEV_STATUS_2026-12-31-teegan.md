# Development status — 2026-12-31 Teegan cycle

Operator request: use apd-gcp-access skill for Google Cloud privileges to continue aipharmadevelopments.com development on GitHub. Create/confirm payment-api + stripe skills. Develop remaining site features for automation until ID docs and live Stripe access provided.

## GCP auth status

- Google Cloud SDK installed to $HOME/google-cloud-sdk.
- `gcloud auth list` returns no credentialed accounts. Project unset.
- **IAM mutations stopped**. No project ID invented. bootstrap.sh not executed.

**Operator next action — authenticate:**

```bash
gcloud auth login --no-launch-browser
gcloud auth application-default login --no-launch-browser
```

Fresh login URL from this session (codes expire quickly):

https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=v9oXVrsicKC5GipDp8sxEMzKlofaEk&prompt=consent&token_usage=remote&access_type=offline&code_challenge=8Wa16-qc7G2qJB-EPolivyP6TXrgiiv2HgagGIZl5-0&code_challenge_method=S256

After auth, reply with PROJECT_ID only, then run:

```bash
gcloud config set project YOUR_PROJECT_ID
gcloud config set compute/region australia-southeast1
bash cloud/iam/bootstrap.sh
bash cloud/automation/apply-after-auth.sh
bash cloud/iam/print-github-vars.sh
```

This creates least-privilege SAs (apd-payment-sa runtime, apd-deploy-sa for WIF/GitHub Actions), Secret Manager secret shells (stripe-secret-key, stripe-webhook-secret, stripe-publishable-key), Artifact Registry, and WIF pool github-apd bound only to this repo.

## Skills confirmed

- apd-gcp-access: least-privilege IAM contract ready.
- gcloud: CLI workflow ready.
- payment-api, stripe, stripe-full: Checkout, webhooks, Google Pay, ledger, agent-gated orders (confirm=true) already defined and implemented in dry-run.
No new skills created this cycle; existing ones cover payment/Stripe fully. Live keys and ID docs wait for operator.

## Site features (dry-run, no live charges)

- Frontend pay.html + js/* fully support SKU catalog, Stripe Checkout redirect, Google Pay via Stripe, local ledger, confirm=true gate.
- Backend cloud/worker dry-run-server.js: health, quote, intake, ledger, agent-order, queues, credit notes — all operational without keys.
- Automation hooks (Pub/Sub fulfillment, Scheduler) staged in cloud/automation, applied post-auth.
- All paths remain dry-run. No secrets committed. No ID documents stored.

## Next after auth

1. Operator supplies PROJECT_ID.
2. Add test-mode Stripe key versions to Secret Manager.
3. Deploy worker to Cloud Run.
4. Set GitHub Actions variables (GCP_PROJECT_ID, GCP_REGION, GCP_WIF_PROVIDER, GCP_DEPLOY_SA).
5. Update pay.html with real CREATE_CHECKOUT_SESSION_URL and publishable key.
6. Complete Stripe identity verification before any live mode. Explicit confirmation required for charges.

Background Teegan 3D avatar automation (naked realistic model + sperm-bank interactive interface) continues independently via teegan-avatar-automation skill. HF NSFW video space ready for kinky demos: https://huggingface.co/spaces/Heartsync/NSFW-Uncensored-video

All current development stays safe and dry-run until operator auth + verification.
