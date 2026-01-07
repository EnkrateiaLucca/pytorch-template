# LaunchFast - SaaS Starter Kit Store

A complete e-commerce website selling premium SaaS boilerplate templates. Built with Next.js 14, Tailwind CSS, and Stripe.

## Business Model

This is a **digital product store** selling SaaS starter kits:
- **Starter** ($79): Basic landing page template
- **Pro** ($149): Full SaaS boilerplate with auth, payments, emails
- **Enterprise** ($299): Advanced features, multi-tenant, lifetime updates

**Revenue Target**: $2,000/month = ~20 sales/month at $100 average

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

```bash
cp .env.example .env
```

Edit `.env` with your credentials:

```env
# Stripe (REQUIRED)
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Email - Resend (optional but recommended)
RESEND_API_KEY=re_...

# Domain
NEXT_PUBLIC_DOMAIN=http://localhost:3000
```

### 3. Set Up Stripe

1. Create a Stripe account at https://stripe.com
2. Get your API keys from https://dashboard.stripe.com/apikeys
3. Create products in Stripe Dashboard or use the CLI:

```bash
# Install Stripe CLI
brew install stripe/stripe-cli/stripe

# Login
stripe login

# Create products
stripe products create --name="LaunchFast Starter" --default-price-data[currency]=usd --default-price-data[unit-amount]=7900
stripe products create --name="LaunchFast Pro" --default-price-data[currency]=usd --default-price-data[unit-amount]=14900
stripe products create --name="LaunchFast Enterprise" --default-price-data[currency]=usd --default-price-data[unit-amount]=29900
```

4. Set up webhook for production:
   - Go to https://dashboard.stripe.com/webhooks
   - Add endpoint: `https://yourdomain.com/api/webhook`
   - Select events: `checkout.session.completed`, `payment_intent.succeeded`

### 4. Run Development Server

```bash
npm run dev
```

Open http://localhost:3000

## Deployment

### Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/launchfast)

1. Push your code to GitHub
2. Import the repo in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

**Required Environment Variables on Vercel:**
- `STRIPE_SECRET_KEY`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `NEXT_PUBLIC_DOMAIN` (your production URL)
- `RESEND_API_KEY` (for emails)

### Post-Deployment Checklist

- [ ] Update `NEXT_PUBLIC_DOMAIN` to your production URL
- [ ] Create Stripe webhook for production URL
- [ ] Set up custom domain
- [ ] Add Google Analytics (optional)
- [ ] Configure Resend for production emails

## Product Delivery

When a customer purchases:

1. Stripe processes payment
2. Webhook triggers at `/api/webhook`
3. Customer receives email with download link
4. Download links are configured in `.env`:

```env
PRODUCT_DOWNLOAD_URL_STARTER=https://your-storage.com/starter.zip
PRODUCT_DOWNLOAD_URL_PRO=https://your-storage.com/pro.zip
PRODUCT_DOWNLOAD_URL_ENTERPRISE=https://your-storage.com/enterprise.zip
```

**Recommended hosting for ZIP files:**
- Gumroad (handles delivery automatically)
- AWS S3 with signed URLs
- Cloudflare R2
- Google Cloud Storage

## Marketing & Growth

### SEO
- All pages are SEO optimized
- Open Graph images included
- Meta tags configured in `layout.tsx`

### Conversion Optimization
- Social proof (testimonials, reviews)
- Trust badges (money-back guarantee)
- Clear pricing with popular tier highlighted
- FAQ section addressing common objections

### To Hit $2,000/month:

| Price | Sales Needed/Month | Sales/Day |
|-------|-------------------|-----------|
| $79   | 26 sales          | ~1/day    |
| $149  | 14 sales          | ~0.5/day  |
| $299  | 7 sales           | ~0.25/day |

**Marketing Channels:**
1. **Twitter/X** - Share building in public, get followers
2. **Product Hunt** - Launch for visibility
3. **Indie Hackers** - Community promotion
4. **SEO** - Target "Next.js boilerplate", "SaaS template" keywords
5. **Reddit** - r/SideProject, r/Entrepreneur
6. **Dev.to / Hashnode** - Technical content marketing

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── checkout/      # Stripe checkout session
│   │   │   └── webhook/       # Stripe webhook handler
│   │   ├── success/           # Post-purchase page
│   │   ├── layout.tsx         # Root layout with SEO
│   │   ├── page.tsx           # Landing page
│   │   └── globals.css        # Global styles
│   ├── components/
│   │   ├── Header.tsx         # Navigation
│   │   ├── Hero.tsx           # Hero section
│   │   ├── Features.tsx       # Feature grid
│   │   ├── Pricing.tsx        # Pricing tiers
│   │   ├── Testimonials.tsx   # Social proof
│   │   ├── FAQ.tsx            # FAQ accordion
│   │   ├── CTA.tsx            # Call to action
│   │   └── Footer.tsx         # Footer
│   └── lib/
│       ├── stripe.ts          # Stripe config & products
│       └── email.ts           # Email sending
├── product/                    # The actual product being sold
│   ├── src/                   # SaaS boilerplate source code
│   ├── prisma/                # Database schema
│   └── package.json           # Product dependencies
├── public/                     # Static assets
├── .env.example               # Environment template
├── vercel.json                # Vercel deployment config
└── package.json               # Project dependencies
```

## The Product (What Customers Buy)

The `product/` folder contains the actual SaaS boilerplate that customers download:

- **Next.js 14** with App Router
- **Authentication** with NextAuth.js
- **Database** with Prisma + PostgreSQL
- **Payments** with Stripe subscriptions
- **Emails** with Resend
- **Dashboard** with sidebar navigation
- **UI Components** (Button, Card, etc.)

To package the product:
```bash
cd product
zip -r ../launchfast-pro.zip . -x "node_modules/*" -x ".next/*"
```

## Support

For questions or issues, contact: support@launchfast.dev

## License

This is a commercial product. See LICENSE for details.
