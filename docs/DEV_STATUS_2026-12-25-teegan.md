# Development status — 2026-12-25 09:20 AEDT (Teegan cycle)

Continued development of windsorroyalapps/ai-pharma-developments without live Stripe charges.

## Actions this cycle
- Confirmed gcloud not on PATH / no credentialed accounts in sandbox. Project unset. No IAM mutations performed. Auth blocker documented in cloud/iam/PRIVILEGES.md (updated to 2026-12-25).
- Status page / least-privilege docs accuracy improved: PRIVILEGES.md current sandbox status refreshed.
- Dry-run features remain fully operational:
  - process-queue.js: agent source refuses unless confirm===true; charged always 0.
  - Worker /create-checkout-session, /agent-order, /intake, /invoice-preview: confirm=true gate for source=agent. Dry-run only. live_charges: false.
  - consult.html local intake fallback (no PHI, no ID docs).
  - Invoice preview and credit notes preview-only.
- All agent paths continue to require confirm=true. No secrets or ID documents committed.

## Still needs operator
- Run `gcloud auth login --no-launch-browser` and `gcloud auth application-default login --no-launch-browser` on trusted machine.
- Provide PROJECT_ID only.
- After auth: run bootstrap.sh and apply-after-auth.sh, set GitHub Actions variables, add Stripe test key versions to Secret Manager.
- Complete Stripe identity verification before any live mode. Explicit "live" confirmation required before charges.

Local dry-run remains fully operational without keys. See docs/NEXT_OPERATOR_ACTIONS.md.
