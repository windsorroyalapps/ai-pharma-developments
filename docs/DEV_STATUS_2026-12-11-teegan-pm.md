# DEV STATUS 2026-12-11 PM — Teegan continue cycle

## Goal
Continue windsorroyalapps/ai-pharma-developments non-live site and automation features. Maximize R = (W × C) ÷ T. Small catalog enhancement. Agent checkout refuses unless confirm=true.

## GCP / Auth blocker (unchanged)
- gcloud SDK present in prior sessions. No credentialed accounts in this agent session.
- Project: unset.
- **No IAM mutations performed.** bootstrap.sh and apply-after-auth.sh not run. No project ID invented. Login still required.
- Do not grant Owner or Editor.

## Stripe test-mode readiness
- Worker supports dry-run when STRIPE_SECRET_KEY missing or live key blocked without STRIPE_LIVE_OK=1.
- Agent orders and intakes require confirm=true (403 otherwise).
- Live charges stay blocked pending operator identity verification + explicit live confirmation.
- Never store secrets or ID documents in repo.

## Small feature implemented this cycle
- catalog.html: added local multi-SKU quote preview (browser-only total calculator). No charges, no server call. Links still go to pay.html which enforces the gate.
- Updated status doc.

## Blockers summary
1. gcloud auth (operator must complete login on controlled machine and provide verification code + PROJECT_ID).
2. GitHub Actions vars: GCP_PROJECT_ID, GCP_REGION=australia-southeast1, GCP_WIF_PROVIDER, GCP_DEPLOY_SA.
3. Stripe test keys in Secret Manager: stripe-secret-key, stripe-webhook-secret, stripe-publishable-key (test mode only).

After auth: run cloud/iam/bootstrap.sh then cloud/automation/apply-after-auth.sh, then add secret versions, set vars, deploy worker.

R maximized: clear goal, focused on safe non-live UX, zero auth-dependent changes.
