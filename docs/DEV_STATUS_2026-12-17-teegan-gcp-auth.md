# DEV STATUS — 2026-12-17 — Teegan GCP Auth + Site Automation (refreshed)

## Goal alignment (W)
Continue least-privilege GCP access setup and site/automation features for aipharmadevelopments.com while Stripe identity verification (ID documents) is pending. No live charges. Maximize results via clear blockers and dry-run readiness.

## Current sandbox status
- Google Cloud SDK installed (this session).
- `gcloud auth list`: No credentialed accounts.
- Project: unset.
- Mutation blocked per apd-gcp-access skill until operator authenticates.

## Fresh auth URL (operator action required)
Open in browser, complete sign-in, then provide the verification code (or complete on a machine that can interact with gcloud):

https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=rZqipGxJBkSd4id21N0Fv0qNcFQqni&prompt=consent&token_usage=remote&access_type=offline&code_challenge=b3wIaKK_OeIpd38gbZhYQGG170tSOzeXBUifArJ5KFs&code_challenge_method=S256

After auth:
1. `gcloud config set project YOUR_PROJECT_ID`
2. `bash cloud/iam/bootstrap.sh`
3. `bash cloud/automation/apply-after-auth.sh`
4. Add Stripe **test** key versions to Secret Manager (names only: stripe-secret-key, stripe-webhook-secret, stripe-publishable-key).
5. Set GitHub Actions variables: GCP_PROJECT_ID, GCP_REGION=australia-southeast1, GCP_WIF_PROVIDER, GCP_DEPLOY_SA.

Live keys and identity docs wait for explicit confirmation after Stripe verification.

## Skills status
Existing companion skills already cover the request:
- apd-gcp-access (IAM, WIF, Secret Manager, least privilege)
- payment-api, stripe, stripe-full (Checkout, webhooks, Google Pay, agent-gated orders with confirm=true)
- gcloud

No new skills created this turn; existing ones are sufficient.

## Site / automation development (dry-run ready)
- Static site + pay.html + Google Pay scaffolding complete.
- Cloud Run worker supports dry-run Checkout, agent confirm=true gate, ledger, credit-note preview, intake, invoice preview, webhook + fulfillment hooks.
- Local ledger on pay.html for browser dry-run.
- No secrets or ID documents in git.

## Next high-impact actions (after auth)
1. Operator completes gcloud login and sets PROJECT_ID.
2. Run bootstrap + apply-after-auth.
3. Deploy worker to Cloud Run with runtime SA.
4. Wire CREATE_CHECKOUT_SESSION_URL + publishable key in pay.html.
5. Test with Stripe test cards.
6. Expand automation: Pub/Sub fulfillment, Scheduler, Firestore ledger.

## Future improvement log
- Multi-currency once explicitly enabled.
- Subscription retainers after live confirmation.
- Signed agent tokens for stronger confirm gate.
- Full Firestore/BigQuery ledger.
- Automated deploy via WIF on push.

Auth remains the primary blocker. Site features continue in dry-run. Provide PROJECT_ID + verification code to unblock IAM.
