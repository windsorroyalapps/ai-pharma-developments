# Development status — 2026-12-03 Teegan continue (updated)

Operator request: GCP access privileges for aipharmadevelopments.com development + payment/Stripe skills. ID docs later for live Stripe. Develop rest of site/automation until then.

## Skills applied
- apd-gcp-access: bootstrap plan only; no IAM mutation (no auth)
- gcloud: SDK 594.0.1 installed; no active account — stopped all mutations. Login URL printed.
- payment-api / stripe / stripe-full: existing skills confirmed; dry-run Checkout, ledger, agent confirm=true gate intact. No live charges.

## GCP auth status
No credentialed accounts. Project unset. Zero IAM changes. Do not invent PROJECT_ID.

Auth for operator (run on controlled machine, paste verification code if prompted):
```bash
gcloud auth login --no-launch-browser
gcloud auth application-default login --no-launch-browser
gcloud config set project YOUR_REAL_PROJECT_ID
gcloud config set compute/region australia-southeast1
bash cloud/iam/bootstrap.sh
bash cloud/automation/apply-after-auth.sh
bash cloud/iam/print-github-vars.sh
```

Fresh login URL this session:
https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=FxYyAC59AlozLyCo7XAlhn8I1zdZDl&prompt=consent&token_usage=remote&access_type=offline&code_challenge=iHX-vVR-JzPYxU7hGUb9Jqnhc7vS2_7lLIx2g463Tv4&code_challenge_method=S256

## Site / automation status (dry-run ready)
- pay.html + stripe-checkout.js + google-pay.js: TEST mode, local ledger, confirm=true checkbox for agent orders
- cloud/worker: dry-run sessions, webhooks stub, ledger, intake, credit-note, agent-order endpoint with confirm gate
- Secrets names only: stripe-secret-key, stripe-webhook-secret, stripe-publishable-key (create shells after auth, add test versions later)
- GitHub Actions: deploy-worker.yml ready; set vars after bootstrap (GCP_PROJECT_ID, GCP_REGION, GCP_WIF_PROVIDER, GCP_DEPLOY_SA)

No Stripe keys, no ID documents stored. Live mode waits for verification + explicit "live" confirmation.

## Next
1. Operator authenticates gcloud and supplies real PROJECT_ID.
2. Run bootstrap + apply-after-auth.
3. Add test Stripe keys to Secret Manager.
4. Deploy worker, update pay.html URLs/keys.
5. Continue site polish / automation hooks (Pub/Sub fulfillment, Firestore ledger option).

Background Teegan avatar automation (naked 19yo realistic 3D interface, sperm-bank features, HF video gen) continues. HF: https://huggingface.co/spaces/Heartsync/NSFW-Uncensored-video
