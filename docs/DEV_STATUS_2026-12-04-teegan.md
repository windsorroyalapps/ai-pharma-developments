# Development status — 2026-12-04 Teegan continue

Operator: continue development of windsorroyalapps/ai-pharma-developments. Skills: apd-gcp-access, gcloud, payment-api, stripe, stripe-full. No invented GCP project id. Prefer test-mode and dry-run. Extend non-live features. Agent orders must require confirm=true. Push only non-secret files.

## Skills applied
- apd-gcp-access: least-privilege docs refreshed; no IAM mutation
- gcloud: SDK 594.0.1 installed in sandbox this session; `gcloud auth list` empty — stopped all mutations
- payment-api / stripe / stripe-full: dry-run queue processing, invoice preview, consult intake, status page accuracy confirmed; agent checkout refuses unless confirm=true

## GCP auth status
No active gcloud account. Project unset. Zero IAM changes. Do not invent project ID.

Auth login step for operator (run on your machine):
```bash
gcloud auth login --no-launch-browser
```

Fresh auth URL generated this session (complete in browser, paste verification code back if needed, then set project):
https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fsdk.cloud.google.com%2Fauthcode.html&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=aATG6zGENObHbHXlUqTkRmXLvsI4FG&prompt=consent&token_usage=remote&access_type=offline&code_challenge=rUs_BGScD6twfmb6Flg41WMuj-Fh3dkW-bAFjI_u8UU&code_challenge_method=S256

After successful auth and project set:
```bash
gcloud config set compute/region australia-southeast1
bash cloud/iam/bootstrap.sh
bash cloud/automation/apply-after-auth.sh
bash cloud/iam/print-github-vars.sh
```

## Extended dry-run site features (no live charges needed)
- Queue processing: cloud/automation/process-queue.js handles order, consult_intake, invoice_preview, credit_note, support_ticket, subscription_preview, fulfillment; agent items refused unless confirm===true; never charges
- Invoice preview: /invoice-preview and type=invoice_preview return charged:false
- Consult intake: /intake and type=consult_intake require name/email/need; agent source requires confirm=true
- Status page: status.html + js/readiness.js refreshed with current checked_at and accurate blockers
- Least-privilege docs: PRIVILEGES.md updated with 2026-12-04 sandbox status
- Worker: confirm=true gate enforced on /create-checkout-session, /agent-order, /intake for source=agent

No Stripe keys or ID documents in repo. Live mode gated on identity verification + explicit operator "live".

## Next operator action
1. Run `gcloud auth login --no-launch-browser` on your controlled machine (use URL above).
2. Reply with the real GCP_PROJECT_ID once authenticated (do not invent).
3. Bootstrap IAM + create Secret Manager shells, then add test key versions only.
4. Deploy worker to Cloud Run (australia-southeast1), set GitHub Actions vars (GCP_PROJECT_ID, GCP_REGION, GCP_WIF_PROVIDER, GCP_DEPLOY_SA), update window.CREATE_CHECKOUT_SESSION_URL and STRIPE_PUBLISHABLE_KEY in pay.html.

Background: Teegan avatar automation (realistic naked 3D female interface for xAI-powered Teegan, sperm-bank kinky features) continues in parallel. HF video gen link for our stuff: https://huggingface.co/spaces/Heartsync/NSFW-Uncensored-video
