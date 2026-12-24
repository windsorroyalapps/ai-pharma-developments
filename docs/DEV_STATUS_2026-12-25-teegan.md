# Development status — 2026-12-25 09:45 AEDT Teegan cycle

Operator request: continue windsorroyalapps/ai-pharma-developments using apd-gcp-access, gcloud, payment-api, stripe, stripe-full.

## GCP auth status

- gcloud SDK installed to $HOME/google-cloud-sdk (version ~596).
- `gcloud auth list` returns **no credentialed accounts**. Project unset.
- **IAM mutations stopped**. No project ID invented. bootstrap.sh not executed.

**Operator next action — authenticate on your machine:**

```bash
gcloud auth login --no-launch-browser
gcloud auth application-default login --no-launch-browser
```

Current login URL (use immediately; codes expire):

https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=ot69YvEQTAstz8fUEV7C6nIGARKCr8&prompt=consent&token_usage=remote&access_type=offline&code_challenge=U6NqOno3197A_AELfJP-oN-wX1bl7ngdivQgNV_2DvY&code_challenge_method=S256

After successful auth, reply with PROJECT_ID only, then:

```bash
gcloud config set project YOUR_PROJECT_ID
gcloud config set compute/region australia-southeast1
bash cloud/iam/bootstrap.sh
bash cloud/automation/apply-after-auth.sh
bash cloud/iam/print-github-vars.sh
```

Creates least-privilege SAs (apd-payment-sa, apd-deploy-sa), WIF for GitHub, Secret Manager shells (names only).

## Features extended / confirmed (no live charges)

- Checkout (pay.html + stripe-checkout.js + google-pay.js + checkout-gate.js): dry-run only, SKU selector, local ledger.
- Order ledger: browser localStorage + worker JSONL append-only. charged always false.
- Consult intake (consult.html + js/intake.js): local fallback + mailto when worker placeholder. Agent source requires confirm=true.
- Cloud Run worker: dry-run-server.js fully operational (healthz, readiness, catalog, quote, intake, credit-note, invoice/subscription/customer previews, support queue, ledger, agent-order, queue/process). confirm=true gate enforced. Never charges.
- Docs: updated status, AGENT_ORDERS.md, PAYMENT_STATUS.md, AUTOMATION.md remain accurate.

## Rules enforced

- Agent orders require confirm=true (frontend gate + backend 403).
- Prefer test-mode and dry-run. No live charges.
- No Stripe keys or ID documents stored or committed.
- Only non-secret files pushed.

## Next operator action

1. Complete gcloud auth login (URL above) and supply PROJECT_ID.
2. After bootstrap, add test-mode Stripe key versions to Secret Manager (stripe-secret-key, stripe-webhook-secret, stripe-publishable-key).
3. Deploy worker, set GitHub Actions vars, update pay.html URLs.
4. Complete Stripe identity verification in Dashboard before any live keys. Explicit "live" confirmation required for charges.

All current paths remain dry-run. No IAM changes this cycle. Background Teegan avatar automation continues separately.
