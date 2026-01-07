# LaunchFast SaaS Boilerplate

Congratulations on your purchase! This is a complete Next.js SaaS boilerplate with authentication, payments, emails, and everything you need to launch your product.

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

```bash
cp .env.example .env
```

Fill in your environment variables (see `.env.example` for all options).

### 3. Set Up Database

```bash
# Push schema to database
npm run db:push

# Generate Prisma client
npm run db:generate
```

### 4. Run Development Server

```bash
npm run dev
```

Open http://localhost:3000

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL + Prisma
- **Authentication**: NextAuth.js
- **Payments**: Stripe
- **Emails**: Resend
- **Deployment**: Vercel

## Features Included

### Authentication
- Email magic links
- Google OAuth
- GitHub OAuth
- Session management
- Protected routes

### Payments
- Stripe subscriptions
- Customer portal
- Webhook handling
- Upgrade/downgrade flows

### Dashboard
- Responsive sidebar
- Stats cards
- Activity feed
- Settings page
- Billing management

### UI Components
- Button variants
- Card components
- Form inputs
- Modal dialogs
- Loading states

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── api/           # API routes
│   │   ├── dashboard/     # Protected dashboard pages
│   │   ├── (auth)/        # Auth pages (login, register)
│   │   └── layout.tsx     # Root layout
│   ├── components/
│   │   ├── ui/            # Reusable UI components
│   │   └── dashboard/     # Dashboard-specific components
│   └── lib/
│       ├── auth.ts        # NextAuth configuration
│       ├── db.ts          # Prisma client
│       ├── stripe.ts      # Stripe configuration
│       ├── email.ts       # Email templates
│       └── utils.ts       # Utility functions
├── prisma/
│   └── schema.prisma      # Database schema
└── public/                # Static assets
```

## Customization

### Branding
1. Update `NEXT_PUBLIC_APP_NAME` in `.env`
2. Replace logo in `components/dashboard/sidebar.tsx`
3. Update colors in `tailwind.config.ts`

### Adding Pages
1. Create new file in `src/app/dashboard/`
2. Add route to sidebar in `components/dashboard/sidebar.tsx`

### Adding Database Models
1. Add model to `prisma/schema.prisma`
2. Run `npm run db:push`
3. Run `npm run db:generate`

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import in Vercel
3. Add environment variables
4. Deploy!

### Environment Variables for Production

Required:
- `DATABASE_URL`
- `NEXTAUTH_SECRET`
- `NEXTAUTH_URL`
- `STRIPE_SECRET_KEY`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `STRIPE_WEBHOOK_SECRET`

Optional:
- `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`
- `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET`
- `RESEND_API_KEY`

## Support

Need help? Contact us at support@launchfast.dev

We also offer:
- Priority email support (Pro tier)
- 1-on-1 setup calls (Enterprise tier)
- Slack channel access (Enterprise tier)

## Updates

Your license includes updates for the period specified in your plan:
- Starter: 3 months
- Pro: 6 months
- Enterprise: Lifetime

Check your email for update notifications, or visit the customer portal.

## License

This code is licensed for use in your own projects. You may:
- Use it for personal and commercial projects
- Modify it as needed
- Use it for client projects

You may NOT:
- Resell or redistribute the template itself
- Share your license with others

Thank you for choosing LaunchFast!
