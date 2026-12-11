# Eywa Studio

A modern animated agency landing page with headless CMS.

Eywa Studio is a digital agency website built with Next.js and Sanity.io. It presents the agency's services, work, and contact information through a series of animated sections powered by Framer Motion. All content is managed via a headless Sanity CMS, and form submissions are delivered to email via Web3Forms. The site is deployed on Vercel.

**Demo deployment:** [https://eywa-studio.vercel.app](https://eywa-studio.vercel.app) (placeholder content, not the client's live site)

---

## Tech Stack

| Tool | Purpose | Version |
|------|---------|---------|
| Next.js | React framework, routing, SSR | 15 |
| TypeScript | Static typing | 5 |
| Tailwind CSS | Utility-first styling | v4 |
| Framer Motion | Animations and transitions | 12 |
| Sanity.io | Headless CMS | 5 |
| Web3Forms | Contact form email delivery | — |
| Vercel | Hosting and deployment | — |

---

## Features

- Fully responsive layout across all screen sizes
- Animated sections using Framer Motion (scroll-triggered and entrance animations)
- Headless CMS via Sanity — all content editable without touching code
- Contact form with real email delivery via Web3Forms
- Embedded Sanity Studio accessible at `/studio`
- Deployed on Vercel, with automatic deploys from GitHub

---

## Project Structure

```
eywa-studio/
├── app/
│   ├── globals.css                    # Design tokens, animations
│   ├── layout.tsx                     # Root layout, metadata, fonts
│   ├── page.tsx                       # Home page — composes all sections
│   └── studio/[[...tool]]/page.tsx    # Embedded Sanity Studio route
├── components/
│   ├── sections/
│   │   ├── hero/
│   │   │   ├── index.tsx              # Server component, layout
│   │   │   ├── HeroText.tsx           # Headline, paragraph, buttons
│   │   │   ├── HeroCards.tsx          # Floating data cards
│   │   │   ├── MotionShapes.tsx       # Animated background shapes
│   │   │   ├── TypingText.tsx         # Typewriter effect
│   │   │   └── LogoReveal.tsx         # Logo entrance animation
│   │   ├── services/
│   │   │   ├── index.tsx              # Async server, fetches Sanity
│   │   │   ├── ServicesHeader.tsx
│   │   │   ├── ServicesList.tsx
│   │   │   └── variants.ts
│   │   ├── faq/
│   │   │   ├── index.tsx              # Async server, fetches Sanity
│   │   │   ├── FAQClient.tsx          # Owns useState(active)
│   │   │   ├── FAQHeader.tsx
│   │   │   ├── FAQQuestionList.tsx
│   │   │   ├── FAQAnswerPanel.tsx
│   │   │   └── variants.ts
│   │   ├── testimonials/
│   │   │   ├── index.tsx              # Async server, slices to 7
│   │   │   ├── TestimonialsClient.tsx # Carousel, responsive perPage
│   │   │   ├── TestimonialsHeader.tsx
│   │   │   ├── TestimonialCard.tsx
│   │   │   └── variants.ts
│   │   ├── contact/
│   │   │   ├── index.tsx              # Async server
│   │   │   ├── ContactInfo.tsx        # Left column, Sanity data
│   │   │   ├── ContactForm.tsx        # Owns state + Web3Forms submit
│   │   │   ├── ContactFields.tsx      # Pure UI, no state
│   │   │   ├── ContactSuccess.tsx
│   │   │   └── variants.ts
│   │   ├── About.tsx                  # Async server component
│   │   ├── AboutClient.tsx            # "use client", motion + image
│   │   ├── Stats.tsx                  # Async server component
│   │   ├── StatsClient.tsx            # "use client", animated stats
│   │   ├── Navbar.tsx                 # Sticky nav, hamburger menu
│   │   ├── Marquee.tsx                # Trusted-by scrolling bar
│   │   └── Footer.tsx
│   └── ui/
│       ├── AnimatedText.tsx
│       ├── Button.tsx
│       ├── ScrollToTop.tsx            # Fixed scroll-to-top button
│       ├── SectionTag.tsx
│       └── SectionWrapper.tsx         # Reusable entrance animation
├── lib/
│   └── utils.ts
├── sanity/
│   ├── client.ts                      # Sanity client config
│   ├── env.ts                         # Reads NEXT_PUBLIC_ env vars
│   ├── queries.ts                     # All GROQ queries
│   ├── types.ts                       # TypeScript types for documents
│   ├── lib/
│   │   ├── image.ts                   # createImageUrlBuilder helper
│   │   └── live.ts
│   └── schemaTypes/                   # service, faq, testimonial,
│       ├── index.ts                   # about, stat, contact schemas
│       ├── service.ts
│       ├── faq.ts
│       ├── testimonial.ts (testmonials.ts)
│       ├── about.ts
│       ├── stat.ts
│       └── contact.ts
├── sanity.config.ts                   # Root Sanity config
├── sanity.cli.ts
├── next.config.ts                     # cdn.sanity.io whitelisted
├── CLAUDE.md
├── AGENTS.md
└── package.json
```

---

## Getting Started

**1. Clone the repository**

```bash
git clone https://github.com/mostafarawhy/eywa-studio.git
cd eywa-studio
```

**2. Install dependencies**

```bash
npm install
```

**3. Set up environment variables**

Create a `.env.local` file at the project root:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
```

**4. Run the development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site. The Sanity Studio is available at [http://localhost:3000/studio](http://localhost:3000/studio).

---

## Environment Variables

| Variable | Description | Where to find it |
|----------|-------------|-----------------|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Unique ID of your Sanity project | [sanity.io/manage](https://www.sanity.io/manage) → project settings |
| `NEXT_PUBLIC_SANITY_DATASET` | Dataset name (typically `production`) | Sanity project → Datasets tab |

---

## CMS

All content is managed through Sanity Studio, accessible at `/studio`. The following content types are defined:

- **Services** — agency service offerings displayed in the services section
- **FAQ** — frequently asked questions with ordered display
- **Testimonials** — client testimonials with metrics and star ratings
- **About** — agency description and image for the about section
- **Stats** — key performance numbers shown in the stats section
- **Contact** — heading, paragraph, and trust items for the contact section

---

## Roadmap

The following features are planned as post-delivery enhancements.

### Phase 1 — AI Chatbot
- Floating chat widget embedded in the landing page
- Powered by OpenRouter or Anthropic API
- Responds based on agency services, pricing, and FAQ content
- Pulls live data from Sanity so answers stay current without code changes

### Phase 2 — Client Dashboard
- Authentication via NextAuth.js v5 — credentials and Google OAuth
- Role-based access control — CLIENT and ADMIN roles
- Clients view project status, messages, and invoices
- Admins manage all clients, update project progress, and send messages

### Phase 3 — Messaging
- Per-project message threads between client and admin
- Email notifications on new messages via Resend
- Real-time updates via polling or WebSockets

### Phase 4 — Payments
- Stripe integration for invoice creation and payment
- Admin generates invoice, client pays directly from dashboard
- Webhook-driven payment status updates
- Prisma 5 + PostgreSQL (Neon) for persistent data storage

## Deployment

The project is deployed on Vercel. Environment variables (`NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET`) must be added in the Vercel dashboard under Project Settings → Environment Variables before deploying. Pushes to `main` trigger automatic deployments.

---

## Screenshots

### Hero
![Hero Section](./public/screenshots/Hero-Section.png)

### Services
![Services Section](./public/screenshots/Services-Section.png)

### About
![About Section](./public/screenshots/About-Section.png)

### Testimonials
![Testimonials Section](./public/screenshots/Testmonials-Section.png)

### FAQ
![FAQ Section](./public/screenshots/FAQ-Section.png)

### Contact
![Contact Section](./public/screenshots/Contact-Form.png)

---

## Author

**Mostafa Rawhy** — [github.com/mostafarawhy](https://github.com/mostafarawhy)
