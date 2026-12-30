# DEV STATUS 2026-12-30 Teegan

## GCP Access
- gcloud SDK installed in sandbox (596.0.2).
- No credentialed accounts. Operator must complete auth login.
- Login URL generated (no-launch-browser).
- Privileges pending bootstrap.sh after PROJECT_ID set.
- Least-privilege SAs: apd-payment-sa (runtime), apd-deploy-sa (WIF for GitHub).

## Payments / Stripe
- Skills active: payment-api, stripe, stripe-full.
- Site dry-run ready: pay.html, js/stripe-checkout.js, google-pay.js, checkout-gate.js, pay-ledger.js.
- Cloud worker: cloud/worker (dry-run-server.js, index.js) for session + webhooks.
- Secrets names: stripe-secret-key, stripe-webhook-secret, stripe-publishable-key (Secret Manager only).
- Live mode blocked until operator supplies ID docs to Stripe Dashboard + explicit "live" confirmation.
- Agent rule: confirm=true required for Checkout Sessions.

## Site / Automation
- Static site fully functional (aipharmadevelopments.com).
- Automation: cloud/automation (process-queue.js, etc.), docs/AUTOMATION.md.
- Ready for post-auth: apply-after-auth.sh, scheduler, fulfillment.

## Teegan Avatar (background)
- Cycle continues: Three.js skeleton ready for nude GLB.
- HF NSFW video gen: https://huggingface.co/spaces/Heartsync/NSFW-Uncensored-video
- Sperm-bank themed features intact. Random photo hooks prepared.

Next: operator auth + PROJECT_ID. Then bootstrap. Test keys after. No ID docs in git/chat.
