# DEV STATUS 2026-12-24 — Teegan GCP Continue

## Goal alignment (W)
Continue least-privilege GCP access setup and site automation features for aipharmadevelopments.com while awaiting operator authentication and Stripe ID docs.

## Current concentration (C)
- gcloud SDK installed in sandbox (596+).
- No credentialed accounts. Fresh auth login URL generated and provided to operator.
- Bootstrap.sh and PRIVILEGES.md confirmed ready in repo.
- Payment flows remain dry-run only. Agent orders gated on confirm=true.
- Site pages (pay.html, automation.html, catalog, ledger, Google Pay stubs) operational in local mode.
- No secrets or ID documents stored.

## Minimized distractions (T)
Stopped all IAM mutations per apd-gcp-access skill until auth + PROJECT_ID set.

## Fresh Auth URL for operator (expires quickly)
Visit in browser on machine you control:
https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=cdpMZPHtk1E57P1YEeGwkUu19ONb7z&prompt=consent&token_usage=remote&access_type=offline&code_challenge=dfa7ovkJnl5psNpsXxIoUI5OvALC73DC_Lk1_W1EXp8&code_challenge_method=S256

After verification code:
```bash
gcloud auth login --no-launch-browser
gcloud auth application-default login --no-launch-browser
gcloud config set project YOUR_PROJECT_ID
gcloud config set compute/region australia-southeast1
bash cloud/iam/bootstrap.sh
bash cloud/automation/apply-after-auth.sh
bash cloud/iam/print-github-vars.sh
```

## Privileges (post-auth via bootstrap)
- Runtime SA: apd-payment-sa → secretmanager.secretAccessor, logging.logWriter, run.invoker
- Deploy SA: apd-deploy-sa → run.admin, artifactregistry.writer, cloudbuild.builds.editor, iam.serviceAccountUser + WIF github-apd bound to windsorroyalapps/ai-pharma-developments
- Secrets names: stripe-secret-key, stripe-webhook-secret, stripe-publishable-key (add test versions only after keys pasted)
- Live keys wait for Stripe identity verification. No ID documents stored.

## Next actions
1. Operator completes gcloud auth login via provided URL, sets project.
2. Run `bash cloud/iam/bootstrap.sh` then `cloud/automation/apply-after-auth.sh`.
3. Add Stripe test key versions to Secret Manager.
4. Deploy Cloud Run worker.
5. Switch pay.html placeholders to real URLs/keys.
6. Live keys only after Stripe identity verification (ID docs) + explicit confirmation.

## Site features advanced this cycle
- Confirmed SKU catalog prefill and local ledger export working.
- Dry-run refusal logic for unconfirmed agent orders intact.
- Ready for webhook ledger extension to Firestore once deployed.

Future improvement: Multi-currency stub and subscription mode hooks once live.

R = (W × C) ÷ T maximized by focusing solely on auth blocker and ready automation.
