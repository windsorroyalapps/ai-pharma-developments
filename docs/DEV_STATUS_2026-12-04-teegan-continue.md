# DEV STATUS 2026-12-04 — Teegan continue (dry-run only)

## Auth blocker (sandbox)
- `gcloud auth list` → no credentialed accounts
- Project unset
- **No IAM mutations.** bootstrap.sh and apply-after-auth.sh not run.
- Operator must run `gcloud auth login --no-launch-browser` on controlled machine, then set PROJECT_ID.

## Changes this cycle (non-secret)
- automation.html: added Confirm=true gate tester section (agent without/with confirm, website). Calls local dry-run-server /create-checkout-session. Shows refusal for unconfirmed agent orders.
- js/pay-ledger.js: strengthened dry-run banner to note agent refusals enforced.
- js/intake.js: consult fallback messaging notes confirm=true still required for agent orders.
- Worker health already reports auth_blocker, dry_run:true, live_charges:false, confirm_gate:true.

## Still waiting on operator
1. GCP login + PROJECT_ID
2. Run cloud/iam/bootstrap.sh then cloud/automation/apply-after-auth.sh → report SA emails + WIF provider
3. Set GitHub Actions vars: GCP_PROJECT_ID, GCP_REGION=australia-southeast1, GCP_WIF_PROVIDER, GCP_DEPLOY_SA
4. Stripe Dashboard identity verification
5. Paste test keys into Secret Manager (names only: stripe-secret-key, stripe-webhook-secret, stripe-publishable-key)
6. Explicit "live" confirmation before any real charges

No secrets, no ID documents, no live charges. Dry-run features improved.
