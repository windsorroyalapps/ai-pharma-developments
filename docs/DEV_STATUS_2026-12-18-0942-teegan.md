# Development status — 2026-12-18 09:42 AEDT (Teegan continue)

Continued development of windsorroyalapps/ai-pharma-developments under skills apd-gcp-access, gcloud, payment-api, stripe, stripe-full.

## GCP posture
- gcloud CLI not present in this sandbox session (`gcloud: command not found`).
- No active account possible without install + login.
- Project unset. **No IAM mutations performed.** bootstrap.sh and apply-after-auth.sh not run.
- Blocker: operator must run `gcloud auth login --no-launch-browser` on a controlled machine, set PROJECT_ID, then bootstrap.
- Runtime SA must never receive Owner or Editor.

## Payment / Stripe
- Live charges remain blocked. Operator has not said "live".
- No secret key values or ID documents stored.
- confirm=true enforced everywhere (checkout-gate.js, worker, dry-run-server, tools, new client-side gate).
- Dry-run only. charged always false.

## Site & automation (dry-run improvements this cycle)
- automation.html: added offline client-side dry-run gate & localStorage ledger section.
  - Uses js/checkout-gate.js evaluateCheckout.
  - Agent source refused unless confirm=true.
  - Export JSONL, clear, summary. Works without localhost:8080 server.
  - Complements existing server-based ledger/summary/recent.
- Existing pay.html local ledger, gate tester, health, customer/subscription/quote previews remain intact.
- All paths refuse secrets in body.

## Next
Operator GCP auth + project set enables bootstrap (record SA emails + WIF provider). Then test keys in Secret Manager (names only). Until then continue expanding pure client dry-run UX and confirmation hints.

No live Stripe charges. Agent orders require confirm=true. No secrets in git.
