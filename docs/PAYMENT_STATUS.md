# Payment and GCP status — 2026-12-25 09:09 AEDT (Teegan cycle)

Skills in use: `apd-gcp-access`, `gcloud`, `payment-api`, `stripe`, `stripe-full`. No new skill required for payment API or Stripe.

Identity documents stay out of git. Complete Stripe ID verification in Dashboard. Live charges blocked until operator says "live" and keys confirmed.

## Blocker

Sandbox: gcloud SDK 596.0.2 installed to $HOME/google-cloud-sdk. `gcloud auth list` returns no credentialed accounts. Project unset (`gcloud config get-value project` = unset). **IAM not mutated.** `cloud/iam/bootstrap.sh` not run. No project ID invented.

Auth login URL printed this cycle (interactive, cannot complete in sandbox):
```
https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=XWGsH6AOolGVJPJzxkoU26S2gY0o3k&prompt=consent&token_usage=remote&access_type=offline&code_challenge=a040-i33dlMfzMLqHQMVh3k3WSUWdduELXiu1GWxZTg&code_challenge_method=S256
```

**Authenticate now (operator machine):**
```bash
gcloud auth login --no-launch-browser
gcloud auth application-default login --no-launch-browser
```

After auth succeeds, reply with PROJECT_ID only, then run:
```bash
gcloud config set project YOUR_PROJECT_ID
gcloud config set compute/region australia-southeast1
bash cloud/iam/bootstrap.sh
bash cloud/automation/apply-after-auth.sh
bash cloud/iam/print-github-vars.sh
```

## Built / confirmed this cycle (dry-run only)

- confirm=true gate verified active on all agent paths in dry-run-server.js and index.js.
- Secrets remain name-only: stripe-secret-key, stripe-webhook-secret, stripe-publishable-key.
- Existing local ledgers, queues, previews, support queue, readiness, catalog, quote, intake, credit-note, subscription-preview, customer-preview operational without keys.
- Agent orders require `confirm=true`. Website orders always allowed. charged always false in dry-run.
- Keyless dry-run-server.js exposes /healthz, /create-checkout-session, /agent-order, /quote, /intake, /credit-note, /invoice-preview, /subscription-preview, /customer-preview, /ledger/summary, /support/queue, /stats, /queues/summary (new this cycle).
- Queue processor and ledger remain append-only, never charge.

## Blocked on operator
1. GCP login + PROJECT_ID
2. bootstrap + GitHub Actions vars (GCP_PROJECT_ID, GCP_REGION, GCP_WIF_PROVIDER, GCP_DEPLOY_SA)
3. Stripe test key versions into Secret Manager (after login)
4. Stripe identity verification before any live keys or charges. Explicit "live" confirmation required.

All features remain dry-run. No live charges. No secret values committed. No IAM mutations this cycle.
