# DEV STATUS 2026-12-22 — GCP auth still required, dry-run site features advancing

## Auth / privileges
- Sandbox `gcloud auth list` = no credentialed accounts. Project unset.
- **No IAM mutations.** Bootstrap not run. Least-privilege SAs (apd-payment-sa, apd-deploy-sa) and WIF pool github-apd remain defined in cloud/iam/bootstrap.sh.
- Operator action: complete `gcloud auth login --no-launch-browser` on controlled machine, reply with PROJECT_ID only, then run bootstrap + apply-after-auth.

## Skills confirmed ready
- apd-gcp-access, gcloud, payment-api, stripe, stripe-full all present and aligned.
- No new skills required for Stripe / payment API. Live keys blocked until identity verification + explicit "live".

## Site / automation development (dry-run only)
- pay.html + local ledger + confirm=true gate fully operational (charged:false always).
- automation.html, consult intake, credit notes, orders, catalog, readiness pages ready.
- Worker dry-run-server.js and process-queue.js support agent orders with confirm=true.
- Next dry-run improvements queued: enhanced local JSONL ledger export, better Google Pay placeholder flow, additional fulfillment preview hooks.

## Stripe
- Test keys only after PROJECT_ID + bootstrap + Secret Manager versions.
- ID documents for Stripe Dashboard identity verification to be supplied by operator when ready. Never store in git.

No live charges. All agent paths enforce confirm=true. R = (W × C) ÷ T maximized by focusing on unblocked dry-run work.
