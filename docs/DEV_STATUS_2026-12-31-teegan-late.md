# DEV_STATUS — 2026-12-31 late (Teegan cycle)

## Goal
Continue windsorroyalapps/ai-pharma-developments: extend dry-run site automation (checkout confirm=true gate, ledger, queues); document GCP auth blocker; push only non-secret files. Live charges stay blocked.

## Skills
apd-gcp-access, gcloud, payment-api, stripe, stripe-full

## GCP / auth
- gcloud SDK 596.0.2 present at `$HOME/google-cloud-sdk`
- `gcloud auth list` → no credentialed accounts
- Project unset — **no IAM mutations**, no project ID invented
- Blocker recorded in `docs/PAYMENT_STATUS.md` and `docs/NEXT_OPERATOR_ACTIONS.md`

## Dry-run extensions this cycle
1. `cloud/worker/dry-run-server.js` — added `GET /queues/summary` (wires `queues-summary.js` + ledger summary fallback)
2. `cloud/automation/process-queue.js` — every row now carries `event` (`queue_processed` | `queue_preview` | `queue_refused`), forces `charged: false` / `live_charges: false`, summary includes `dry_run` + `confirm_gate`
3. `cloud/automation/sample-queue.json` — agent support ticket (must refuse) + website careflow-setup order (confirm=true)

## Verification
- `node cloud/automation/process-queue.js cloud/automation/sample-queue.json` with `APD_LEDGER_DIR` → 13 rows, refused agent tickets, zero charges, confirm gate enforced

## Not done (operator-gated)
- GCP auth + PROJECT_ID
- bootstrap / WIF / deploy SA
- Secret Manager test key versions
- Cloud Run deploy
- Live mode (blocked until explicit "live")

## Safety
- No Stripe keys, ID documents, or service-account JSON committed
- Agent orders require `confirm=true`
- Live charges remain blocked
