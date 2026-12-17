# DEV STATUS 2026-12-18 — Dry-run improvements, GCP auth blocker

## Auth status
- `gcloud auth list` → No credentialed accounts.
- Project not set.
- **No IAM mutations performed.** Bootstrap and apply-after-auth scripts not run.
- Operator must run `gcloud auth login --no-launch-browser` and set project before any GCP changes.

## What was improved (dry-run only, no live charges)
- pay.html local ledger: strengthened dry-run banners, forced charged=false, better summary stats.
- automation.html: confirm=true gate tester and /health checker already present; messaging clarified.
- consult.html + js/intake.js: local fallback + mailto remains solid when worker URL is placeholder.
- cloud/worker/dry-run-server.js: health endpoint reports blockers (gcp_auth_missing, stripe_test_key_missing, stripe_identity_verification_pending). live_charges always false. confirm=true gate enforced.

## Still waiting on operator
1. GCP login + project set → then run `cloud/iam/bootstrap.sh` and `cloud/automation/apply-after-auth.sh`.
2. Report SA emails (apd-payment-sa, apd-deploy-sa) and WIF provider after bootstrap.
3. Stripe Dashboard identity verification for live keys. Test keys only until then.
4. Set GitHub Actions variables: GCP_PROJECT_ID, GCP_REGION=australia-southeast1, GCP_WIF_PROVIDER, GCP_DEPLOY_SA.
5. Never store ID documents or secret key values in git.

No live Stripe charges. All agent paths require confirm=true.
