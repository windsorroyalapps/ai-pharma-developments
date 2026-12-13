# Payment and GCP status — 2026-12-14 09:00 AEDT (Teegan cycle)

Skills in use: `apd-gcp-access`, `gcloud`, `payment-api`, `stripe`, `stripe-full`. No new skill required for payment API or Stripe.

Identity documents stay out of git. Complete Stripe ID verification in Dashboard. Live charges blocked until operator says "live" and keys confirmed.

## Blocker

Sandbox: gcloud SDK installed to $HOME/google-cloud-sdk (version 595.0.0). `gcloud auth list` empty (no credentialed accounts). Project unset. **IAM not mutated.** `cloud/iam/bootstrap.sh` not run. No project ID invented.

**Authenticate now (operator machine):**
```bash
gcloud auth login --no-launch-browser
gcloud auth application-default login --no-launch-browser
```

Current session attempt produced this URL (paste verification code back on operator machine):
https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=SXbl2tmNv3FfVmivaryMaViWYLWJ1C&prompt=consent&token_usage=remote&access_type=offline&code_challenge=-l-krACdbdTrBHuADzNSJQ7pMm-vwuxQqg7-_fc84pE&code_challenge_method=S256

After auth succeeds, reply with PROJECT_ID only, then run:
```bash
gcloud config set project YOUR_PROJECT_ID
gcloud config set compute/region australia-southeast1
bash cloud/iam/bootstrap.sh
bash cloud/automation/apply-after-auth.sh
bash cloud/iam/print-github-vars.sh
```

## Built / improved this cycle (dry-run only)

- Confirmed full POST handlers in `cloud/worker/dry-run-server.js` and `index.js` (create-checkout-session, agent-order, credit-note, intake, invoice-preview, customer-preview, subscription-preview, queue/process) with confirm=true gate. charged always false. Secrets redacted.
- Ledger appends on all dry-run events. summarizeDir tracks credit notes, intakes, refusals.
- Automation console (`automation.html`) forms target localhost:8080; dry-run server matches them.
- No secrets or ID documents stored. Live charges still blocked. Runtime SA never granted Owner/Editor. WIF pool bound only to windsorroyalapps/ai-pharma-developments. Region australia-southeast1.
- Static site (pay.html, automation.html, status.html, readiness.html) remains dry-run ready. Agent orders require confirm=true. Local browser ledger in pay.html.

## Still needs operator

1. gcloud auth login (no-launch-browser) on a machine that can complete the flow. Reply with PROJECT_ID only.
2. Stripe Dashboard: finish identity verification. Paste test keys only into Secret Manager (names: stripe-secret-key, stripe-webhook-secret, stripe-publishable-key). Never commit values.
3. After bootstrap: set GitHub Actions vars GCP_PROJECT_ID, GCP_REGION=australia-southeast1, GCP_WIF_PROVIDER, GCP_DEPLOY_SA.
4. Explicit "live" confirmation before any live charges. Agent orders always require confirm=true.

Continue expanding static site + dry-run ledger + automation console without live keys or IAM mutations.

R = (W × C) ÷ T. Goal: least-privilege GCP access + agent-gated dry-run Stripe. Concentration on status accuracy and readiness. Distractions minimized.
