# NuClide Checkout Edge Worker (Cloudflare Workers)

Server-side price-locked Stripe Checkout Session creator, PCI-DSS `/embed` iframe host, session status verifier, and HMAC-SHA-256 webhook verifier for `https://nuclide-research.com/shop/`.

## Security Architecture
- **Zero secrets in git or static browser JS:** `STRIPE_SECRET_KEY`, `STRIPE_PUBLISHABLE_KEY`, and `STRIPE_WEBHOOK_SECRET` live strictly in Cloudflare encrypted Worker secrets.
- **Zero external `<script>` tags on `nuclide-research.com`:** `/shop/` embeds `${WORKER_URL}/embed` inside a sandboxed iframe and passes `{ publishable_key, client_secret }` strictly over origin-checked `postMessage` (never in URL query parameters).
- **Air-gap isolation preserved:** `/vault/` and `/crypto-lab/` keep strict `connect-src 'self'` lockdown.

## 3-Step Deploy (Start in Stripe Test Mode First)

```bash
cd /media/cowboy/research/nuclide-research.com/workers

# 1. Authenticate Wrangler with your Cloudflare account
npx wrangler login

# 2. Deploy the Worker (note the printed https://nuclide-checkout.<subdomain>.workers.dev URL)
npx wrangler deploy

# 3. Set Stripe secrets securely in Cloudflare encrypted storage (never paste keys in git/chat)
npx wrangler secret put STRIPE_SECRET_KEY
npx wrangler secret put STRIPE_PUBLISHABLE_KEY
npx wrangler secret put STRIPE_WEBHOOK_SECRET
```

## Stripe Webhook Setup
1. In the Stripe Dashboard (Test Mode first, then Live Mode), open **Developers -> Webhooks -> Add endpoint**.
2. Endpoint URL: `https://<your-worker-host>/api/webhooks/stripe`
3. Events to listen for: `checkout.session.completed` (and `invoice.paid` for subscriptions).
4. Copy the generated signing secret (`whsec_...`) into `npx wrangler secret put STRIPE_WEBHOOK_SECRET`.

## Verify Deployment
```bash
curl -sS https://<your-worker-host>/api/health
```
Expected JSON: `{"ok":true,"service":"nuclide-checkout-worker/v1","skus":20,"embed_enabled":true,"stripe_configured":true}`
