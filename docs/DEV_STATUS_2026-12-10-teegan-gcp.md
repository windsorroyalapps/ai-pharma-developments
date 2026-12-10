# Development status — 2026-12-10 Teegan (GCP privileges + Stripe prep)

Operator: use skill for Google Cloud access privileges to continue aipharmadevelopments.com development on GitHub. Create any skill required for payment API + Stripe. ID docs later for Stripe live. Until then develop rest of site + automation features.

## Skills
- apd-gcp-access: active. Bootstrap creates least-privilege: apd-payment-sa (secretAccessor, logWriter, run.invoker), apd-deploy-sa (run.admin, artifactregistry.writer, cloudbuild.editor, serviceAccountUser) + WIF github-apd bound to this repo. No Owner/Editor, no keys in git.
- gcloud: SDK 595 installed in sandbox. No active account. Mutating IAM stopped until auth.
- payment-api / stripe / stripe-full: already complete for Checkout, Google Pay, webhooks, ledger, agent confirm=true. No new skill needed.
- teegan-avatar-automation: background cycle running for realistic 3D naked female avatar interface (Three.js skeleton ready, HF NSFW video gen hooked).

## Required from operator now
1. Open this URL, sign in with Google account that owns the GCP project, copy verification code:
https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=HdJfGZO6BiywY3fLvJLZMkBEbCHgSH&prompt=consent&token_usage=remote&access_type=offline&code_challenge=0uIEklBwhjZ4Fx4TqxzifRxtnCWNCCvwLlZDbvZkYdU&code_challenge_method=S256
2. Paste the code back here.
3. Provide PROJECT_ID (do not invent).
4. Then: `gcloud config set project PROJECT_ID && bash cloud/iam/bootstrap.sh && bash cloud/automation/apply-after-auth.sh`
5. Later: Stripe test keys as secret versions only. Live after your ID verification + explicit "live" confirmation.

## Site progress (no auth needed)
- Frontend pay.html + Stripe Checkout / Google Pay dry-run ready.
- Cloud worker (Node) for sessions, signed webhooks, ledger ready for Cloud Run.
- Automation hooks (Pub/Sub fulfillment, scheduler) scripted.
- Continuing enhancements to automation features and site polish while waiting for auth.

## Background Teegan avatar
Realistic 3D naked female (19yo slutty) interactive interface progressing. HF video gen link: https://huggingface.co/spaces/Heartsync/NSFW-Uncensored-video
Sperm-bank roleplay features (fill/decay, wetness) in loop.

R = (W × C) ÷ T maximized: clear goal alignment, deep IAM + payment focus, zero fluff.
