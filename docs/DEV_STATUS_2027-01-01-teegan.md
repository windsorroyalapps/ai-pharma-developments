# Development status — 2027-01-01 09:00 AEDT Teegan cycle

Operator: continue development of windsorroyalapps/ai-pharma-developments. Use skills apd-gcp-access, gcloud, payment-api, stripe, stripe-full. Do not invent GCP project id. If gcloud has no active account, do not mutate IAM and record the blocker in docs/PAYMENT_STATUS.md. Do not store Stripe ID documents or secret key values in git. Keep live charges blocked until the operator says live. Prefer dry-run checkout, ledger, and automation features. Agent orders must require confirm=true. Push only non-secret site and docs changes to main.

## Skills applied
- apd-gcp-access — least-privilege plan ready, bootstrap not run (no auth)
- gcloud — SDK 596.0.2 installed to $HOME/google-cloud-sdk, no credentialed accounts, project unset
- payment-api / stripe / stripe-full — dry-run only, confirm=true gate enforced, live blocked

## GCP
- gcloud present at /root/google-cloud-sdk/bin/gcloud (version 596.0.2)
- No credentialed accounts. Project unset. Zero IAM mutations.
- Auth URL (run on your machine, then reply PROJECT_ID only):

https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=Z5fCoisCT0QSsvKylN8Q50zrsCT56V&prompt=consent&token_usage=remote&access_type=offline&code_challenge=KTsWwuxWwfnMADDrSHoJjE9J6LEya3q2XMj0Wn-0pMA&code_challenge_method=S256

After auth:
```bash
gcloud config set project PROJECT_ID
gcloud config set compute/region australia-southeast1
bash cloud/iam/bootstrap.sh
bash cloud/automation/apply-after-auth.sh
bash cloud/iam/print-github-vars.sh
```

## Stripe / Payment
- Live mode gated. confirm=true required for all agent orders.
- Dry-run fully operational (worker dry-run-server.js, process-queue, ledgers, credit notes, fulfillment stubs, previews).
- No keys or ID documents in repo. You supply ID docs to Stripe Dashboard when ready; then paste test keys only into Secret Manager versions.

## Site automation features continuing without live keys
- pay.html + stripe-checkout.js + google-pay.js dry-run ready
- automation.html local queue + ledger
- process-queue.js handles: order, consult_intake, support_ticket, invoice_preview, subscription_preview, fulfillment
- readiness.html + status blockers
- tools/* dry-run validators

## Next high-R actions (after PROJECT_ID)
1. Bootstrap IAM + secrets shells
2. Add test key versions only
3. Deploy worker to Cloud Run (australia-southeast1)
4. Wire CREATE_CHECKOUT_SESSION_URL + publishable key in pay.html
5. GitHub Actions vars (GCP_PROJECT_ID, GCP_REGION, GCP_WIF_PROVIDER, GCP_DEPLOY_SA)
6. Expand dry-run fulfillment + Pub/Sub after deploy

No live charges until you explicitly say "live" after ID verification.

Background: Teegan avatar automation continues in parallel (3D interface / HF video gen hooks). HF NSFW video space ready for kinky stuff.
