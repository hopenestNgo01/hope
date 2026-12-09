# HopeNest Foundation website

React + Vite + Tailwind. Single-page home with separate pages for Donate and Policies.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production files in dist/
```

## Fill in your real details: `src/config/site.js`

Everything real-world lives in one file. Empty values are hidden automatically, so the
site never shows a fake number or a dead link.

| What | Field |
|---|---|
| Email, phone, WhatsApp, address, map link | `contact` |
| Instagram / Facebook / LinkedIn / YouTube | `social` |
| Founder name and message | `founder` |
| Contact form delivery (e.g. a free Formspree form URL) | `formEndpoint` |
| Registration status (Trust, PAN, 12A, 80G, Darpan, CSR-1) | `compliance` (status: `done` / `in-progress` / `planned`, plus `number`) |
| Online donations: UPI, QR, bank, payment link | `donations` (set `enabled: true` only after bank + legal setup) |

## Donations: ready now, payment gateway later

The donation form on `#/donate` (amount, once/monthly, donor details, PAN for 80G,
FCRA declaration) already works. It runs in one of two modes, chosen by config:

**1. Pledge mode (now).** Set `formEndpoint` (e.g. a free Formspree form). Each pledge arrives
with amount, frequency, name, email, phone, PAN and a reference like `HN-XXXX`. No money is taken;
you contact donors once the bank account is ready.

**2. Live payments (later, Razorpay).** Once registration, PAN and the organisation's current
account are done:

1. Create a Razorpay account in the organisation's name and complete KYC.
2. Deploy on Vercel (the `api/` folder becomes `/api/create-order` and `/api/verify-payment`).
3. In Vercel → Settings → Environment Variables add `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`,
   and optionally `RAZORPAY_MONTHLY_PLAN_ID` (a ₹1/month plan, used for monthly giving).
4. In `src/config/site.js` → `donations`:
   ```js
   enabled: true,
   gateway: 'razorpay',
   razorpayKeyId: 'rzp_live_xxxxx',      // key ID only, never the secret
   orderEndpoint: '/api/create-order',
   verifyEndpoint: '/api/verify-payment',
   eightyG: true,                        // only after 80G approval
   ```
5. Test with `rzp_test_` keys first, then switch to live keys.

The form, buttons and thank-you screen switch to "Donate securely" automatically.
UPI ID / QR / bank details in `donations` are shown as an alternative when filled in.
Another gateway (Cashfree, PayU, Instamojo) only needs a new function in `src/lib/payments.js`.

## Adding photographs

Put consented photos in `public/photos/` and pass `src` to any `<Photo />`:

```jsx
<Photo src="/photos/meal-day.jpg" alt="Children sharing a meal" className="aspect-[4/3] w-full" />
```

Never use photos that identify a child without written guardian consent (see the Child Safeguarding policy).

## Pages

- `/` home: About, Founder note, Programmes, Transparency tracker, Principles, Get involved, Stories, FAQ, Contact
- `#/donate`: giving tiers, pledge form (or UPI/bank when enabled), in-kind wishlist, CSR, giving FAQ
- `#/privacy`, `#/terms`, `#/child-safeguarding`: draft policies (get them reviewed by a legal adviser)

## Before launch

- Set the final domain in `src/config/site.js` (`url`), `public/robots.txt` and `public/sitemap.xml`
- Connect the contact form (`formEndpoint`)
- Deploy `dist/` to Netlify, Vercel, Cloudflare Pages or any static host
