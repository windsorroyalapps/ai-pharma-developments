# Development status — 2026-12-04 Teegan continue

Operator request: use skills for GCP access privileges to continue aipharmadevelopments.com development on GitHub. Create/ensure payment API + Stripe skills. Develop site features and automation until ID docs for Stripe live access are provided.

## Skills applied this session
- apd-gcp-access: confirmed least-privilege plan (apd-payment-sa runtime, apd-deploy-sa + WIF github-apd). No mutation — auth missing.
- gcloud: SDK 594.0.1 installed in sandbox. No active account. Project unset. Stopped all IAM/resource changes.
- payment-api / stripe / stripe-full: existing skills confirmed complete for Checkout, webhooks, Google Pay, ledger, agent-gated (confirm=true) orders. No new skill required; dry-run path ready.

## GCP auth status
No active gcloud account. Zero IAM changes. Do not invent PROJECT_ID.

Fresh auth URL for operator (complete in browser, then paste verification code if continuing in this environment):

https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=nni6cYdoib7WuHXXERnjCUpRGDblPn&prompt=consent&token_usage=remote&access_type=offline&code_challenge=cpSPTtTcZzT7WWah9GDwEiR7WMhLDm3H2wR38wekNGg&code_challenge_method=S256

After auth + gcloud config set project PROJECT_ID + region australia-southeast1:
```bash
bash cloud/iam/bootstrap.sh
bash cloud/automation/apply-after-auth.sh
bash cloud/iam/print-github-vars.sh
```
Then set GitHub Actions secrets/vars: GCP_PROJECT_ID, GCP_REGION, GCP_WIF_PROVIDER, GCP_DEPLOY_SA.

## Site & automation developed (non-live)
- Repo cloned and inspected: full static site + Cloud Run worker with dry-run Checkout, ledger, intake, credit notes, retainers preview, confirm=true gate.
- Existing pages (pay.html, consult.html, automation.html, careflow.html, orders.html, invoices.html, retainers.html, etc.) and JS (stripe-checkout.js, checkout-gate.js, pay-ledger.js) ready for local/test.
- Worker readiness() reports auth_blocker + dry_run true.
- No secrets, no ID documents, no live charges.

## Next steps
1. Operator completes gcloud auth (URL above) and replies with real GCP_PROJECT_ID.
2. Bootstrap IAM + Secret Manager shells for stripe-*-key names.
3. Add test key versions only.
4. Deploy worker, update pay.html URLs/keys.
5. Continue automation: Pub/Sub fulfillment, Scheduler, agent tools.
6. Live Stripe after ID verification + explicit "live" confirmation.

HF video gen for kinky parallel: https://huggingface.co/spaces/Heartsync/NSFW-Uncensored-video
