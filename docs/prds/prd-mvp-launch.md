# PRD: Beky's Flower Boutique — MVP Launch

## Introduction

Beky's Flower Boutique is an online flower shop where customers can browse, customize, and order flower bouquets for delivery. Customers can choose from preset bouquets or build fully custom arrangements by selecting individual flower types, colors, and quantities. They can add a personal touch with a typed or handwritten note, select a delivery date and time (including express/same-day), and check out as a guest or with an account. An admin panel lets Beky manage her flower inventory, pricing, and incoming orders.

## Goals

- Launch a functional e-commerce flower shop with a beautiful, inviting UI
- Enable customers to build custom bouquets with an intuitive visual builder
- Support both guest checkout and optional account creation for order history
- Provide flexible delivery scheduling including same-day/express options
- Give Beky a simple admin dashboard to manage products and fulfill orders
- Run entirely locally with Docker (PostgreSQL) — no cloud dependencies for dev

## Architecture Recommendation

### Option A: Next.js Monolith (Recommended ✅)

Single Next.js app with App Router handling both storefront and admin.

| Pros | Cons |
|------|------|
| Fastest to build | Admin and store share one deploy |
| Shared types, components, auth | Slightly more complex routing |
| Single Docker Compose setup | |
| Easy local dev | |

### Option B: Separate Frontend + API

Next.js storefront with a standalone Express/Fastify API.

| Pros | Cons |
|------|------|
| Clean API boundary | More boilerplate, two servers |
| Could swap frontends later | Slower to build |
| Independent scaling | Docker Compose more complex |

### Option C: Next.js + Separate Admin (e.g., Retool/AdminJS)

Next.js storefront with a low-code admin tool.

| Pros | Cons |
|------|------|
| Admin built very fast | Extra dependency |
| Storefront stays clean | Less customizable admin |
| | Harder to keep local-only |

**Recommendation:** Option A — Next.js monolith. Fastest path to MVP, keeps everything in one codebase, and the admin panel can live under `/admin` route group. Easy to split later if needed.

## User Stories

### US-001: Project Scaffolding & Database Setup

**Description:** As a developer, I need the Next.js project scaffolded with Prisma, PostgreSQL (Docker), Tailwind, and shadcn/ui so that all subsequent stories have a working foundation.

**Documentation:** No

**Tools:** No

**Considerations:** local-dev

**Credentials:** none

**Acceptance Criteria:**

- [ ] Next.js 14 app created with App Router, TypeScript strict mode
- [ ] Tailwind CSS configured with a warm, floral color palette
- [ ] shadcn/ui initialized with base components (Button, Card, Input, Dialog, Select, Sheet, Badge)
- [ ] Prisma configured with PostgreSQL connection
- [ ] Docker Compose file with PostgreSQL 16 service on port 5433 (avoid conflicts)
- [ ] Prisma schema includes initial models: `Flower`, `FlowerCategory`, `Color`, `BouquetPreset`, `BouquetPresetItem`, `CartItem`, `Order`, `OrderItem`, `User`, `DeliverySlot`
- [ ] Seed script populates sample flowers (roses, tulips, lilies, sunflowers, daisies, peonies, orchids), categories, and colors
- [ ] `npm run dev` starts on port 4002
- [ ] `docker compose up -d db` starts PostgreSQL
- [ ] `npx prisma migrate dev` runs without errors
- [ ] `npx prisma db seed` populates sample data
- [ ] Typecheck passes
- [ ] Lint passes

### US-002: Storefront Layout & Navigation

**Description:** As a customer, I want a beautiful storefront with clear navigation so I can browse the shop and find what I need.

**Documentation:** No

**Tools:** No

**Considerations:** none

**Credentials:** none

**Acceptance Criteria:**

- [ ] Responsive layout with header (logo, nav, cart icon with item count), main content area, and footer
- [ ] Navigation links: Home, Shop, Custom Bouquet, About, Contact
- [ ] Mobile hamburger menu for small screens
- [ ] Cart icon in header shows current item count (from Zustand store)
- [ ] Warm, inviting design with floral aesthetic (soft pinks, greens, cream tones)
- [ ] Hero section on homepage with call-to-action to shop or build custom bouquet
- [ ] Typecheck passes
- [ ] Lint passes
- [ ] Verify in browser

### US-003: Flower Catalog & Browsing

**Description:** As a customer, I want to browse available flowers and preset bouquets so I can find arrangements I like.

**Documentation:** No

**Tools:** No

**Considerations:** none

**Credentials:** none

**Acceptance Criteria:**

- [ ] Shop page displays flower categories and preset bouquets as cards with images, names, and prices
- [ ] Filter by category (Roses, Mixed, Seasonal, etc.)
- [ ] Filter by price range
- [ ] Sort by price (low-high, high-low) and name
- [ ] Each preset bouquet card shows: image, name, description, price, flower count
- [ ] Click a preset to view detail page with full description and "Add to Cart" / "Customize This" buttons
- [ ] Responsive grid: 1 col mobile, 2 col tablet, 3-4 col desktop
- [ ] Loading skeleton states while fetching
- [ ] Typecheck passes
- [ ] Lint passes
- [ ] Verify in browser

### US-004: Custom Bouquet Builder

**Description:** As a customer, I want to build a bouquet from scratch by choosing individual flowers, colors, and quantities so I can create something truly personal.

**Documentation:** No

**Tools:** No

**Considerations:** none

**Credentials:** none

**Acceptance Criteria:**

- [ ] Dedicated `/build` page with a visual bouquet builder
- [ ] Left panel: flower selection with categories, search, and color filters
- [ ] Each flower shows: name, available colors, price per stem
- [ ] Customer can add flowers to the bouquet with: flower type, color, quantity (1-50)
- [ ] Right panel: live bouquet summary showing selected flowers, quantities, per-item cost, and running total
- [ ] Customer can remove individual flowers or adjust quantities in the summary
- [ ] "Start from Preset" option loads a preset bouquet's flowers into the builder for customization
- [ ] Size selector (Small: 6-12 stems, Medium: 12-24 stems, Large: 24-50 stems) with price guidance
- [ ] Wrapper/packaging style selector (classic paper, burlap, luxury box, glass vase)
- [ ] Minimum order: at least 3 stems required
- [ ] "Add to Cart" button enabled only when bouquet meets minimum
- [ ] Zustand store persists builder state across page navigation (but not across sessions)
- [ ] Typecheck passes
- [ ] Lint passes
- [ ] Verify in browser

### US-005: Handwritten Note (Typed + Canvas)

**Description:** As a customer, I want to add a personal note to my bouquet — either typed or handwritten — so the recipient gets a heartfelt message.

**Documentation:** No

**Tools:** No

**Considerations:** none

**Credentials:** none

**Acceptance Criteria:**

- [ ] Note step available during checkout and in the bouquet builder
- [ ] Two tabs: "Type Your Note" and "Handwrite Your Note"
- [ ] Typed note: textarea with character limit (300 chars), font preview showing how it'll look on the card
- [ ] Handwritten note: HTML Canvas drawing area where customer writes with mouse or touch
- [ ] Canvas tools: pen color (black, blue, dark green), pen thickness (thin, medium, thick), undo, clear
- [ ] Touch/stylus support for mobile/tablet users
- [ ] Preview of the note on a card mockup (shows what the physical card will look like)
- [ ] Canvas data saved as PNG image (base64 or file upload)
- [ ] Option to skip the note entirely
- [ ] Typecheck passes
- [ ] Lint passes
- [ ] Verify in browser

### US-006: Shopping Cart

**Description:** As a customer, I want a shopping cart to review my selections, adjust quantities, and see the total before checkout.

**Documentation:** No

**Tools:** No

**Considerations:** none

**Credentials:** none

**Acceptance Criteria:**

- [ ] Cart accessible via slide-out sheet from header icon and dedicated `/cart` page
- [ ] Each cart item shows: bouquet name/description, flower summary, packaging choice, note preview (if added), quantity, line total
- [ ] Adjust bouquet quantity (1-10) or remove item
- [ ] "Edit Bouquet" link takes user back to builder with that bouquet's configuration loaded
- [ ] Cart subtotal, delivery fee, and total displayed
- [ ] "Continue Shopping" and "Proceed to Checkout" buttons
- [ ] Empty cart state with link to shop
- [ ] Cart persisted in Zustand with localStorage hydration (survives page refreshes)
- [ ] Typecheck passes
- [ ] Lint passes
- [ ] Verify in browser

### US-007: Delivery Scheduling

**Description:** As a customer, I want to choose a delivery date and time slot (including express/same-day) so my flowers arrive exactly when needed.

**Documentation:** No

**Tools:** No

**Considerations:** none

**Credentials:** none

**Acceptance Criteria:**

- [ ] Delivery step in checkout flow
- [ ] Calendar date picker showing available delivery dates (next 30 days)
- [ ] Unavailable dates grayed out (Sundays, holidays — configurable by admin)
- [ ] Time slot selection: Morning (8-12), Afternoon (12-5), Evening (5-8)
- [ ] Three delivery tiers with pricing:
  - Standard (2-3 business days): free over $50, otherwise flat $8
  - Express (next business day): $15
  - Same-day (if ordered before 12pm): $25
- [ ] Same-day option hidden if current time is past cutoff
- [ ] Delivery address form: name, street, apt/suite, city, state, zip, phone, delivery instructions
- [ ] Address validation (required fields, zip format)
- [ ] Delivery fee updates cart total in real-time
- [ ] Typecheck passes
- [ ] Lint passes
- [ ] Verify in browser

### US-008: Guest Checkout with Optional Account

**Description:** As a customer, I want to check out without creating an account, but optionally sign up to save my order history.

**Documentation:** No

**Tools:** No

**Considerations:** none

**Credentials:** none

**Acceptance Criteria:**

- [ ] Checkout page with step indicator: Cart → Delivery → Note → Payment → Confirmation
- [ ] Guest checkout: only requires email, name, delivery address — no password needed
- [ ] After order placement, offer "Create account to track this and future orders" with password field
- [ ] Account creation: email + password via NextAuth.js with credentials provider
- [ ] If logged in, pre-fill name and email; show saved addresses
- [ ] Login/Register accessible from header (not required to browse or checkout)
- [ ] Order history page for logged-in users: list past orders with status, date, total
- [ ] Typecheck passes
- [ ] Lint passes
- [ ] Verify in browser

### US-009: Payment Integration (Stripe)

**Description:** As a customer, I want to pay securely for my order so the transaction is safe and reliable.

**Documentation:** No

**Tools:** No

**Considerations:** none

**Credentials:** required (Stripe, secret + publishable API keys, timing: after-initial-build)

**Acceptance Criteria:**

- [ ] Stripe Checkout or embedded payment form on the payment step
- [ ] Accepts credit/debit cards
- [ ] Order total includes bouquet(s) + delivery fee
- [ ] Stripe payment intent created server-side with correct amount
- [ ] Successful payment creates an Order record in database with status `confirmed`
- [ ] Failed payment shows user-friendly error message with retry option
- [ ] Stripe webhook endpoint receives `payment_intent.succeeded` and updates order status
- [ ] Works in Stripe test mode for local development (test card numbers)
- [ ] Typecheck passes
- [ ] Lint passes
- [ ] Verify in browser

### US-010: Order Confirmation & Email

**Description:** As a customer, I want to receive an order confirmation on screen and via email so I know my order was placed successfully.

**Documentation:** No

**Tools:** No

**Considerations:** none

**Credentials:** required (Resend, API key, timing: after-initial-build)

**Acceptance Criteria:**

- [ ] Confirmation page shows: order number, bouquet summary, delivery details, payment amount, estimated delivery date
- [ ] "Print" button or printer-friendly view
- [ ] Confirmation email sent via Resend with: order number, items, delivery address, total, estimated delivery
- [ ] Email has clean HTML template with Beky's branding
- [ ] For local dev without Resend key: log email to console and skip send (graceful fallback)
- [ ] Typecheck passes
- [ ] Lint passes
- [ ] Verify in browser

### US-011: Admin Dashboard — Overview & Orders

**Description:** As Beky (admin), I want to see an overview of my shop and manage incoming orders so I can fulfill them efficiently.

**Documentation:** No

**Tools:** No

**Considerations:** none

**Credentials:** none

**Acceptance Criteria:**

- [ ] Admin area at `/admin` protected by admin role check (redirect non-admins)
- [ ] Dashboard overview: today's orders, revenue this week, pending orders count, total products
- [ ] Orders list with filters: status (pending, confirmed, preparing, out-for-delivery, delivered, cancelled), date range
- [ ] Order detail view: customer info, bouquet details (flowers, colors, quantities), note preview (typed or handwritten image), delivery info, payment status
- [ ] Update order status with dropdown (confirmed → preparing → out-for-delivery → delivered)
- [ ] Cancel order action with confirmation dialog
- [ ] Typecheck passes
- [ ] Lint passes
- [ ] Verify in browser

### US-012: Admin — Product & Inventory Management

**Description:** As Beky (admin), I want to manage my flower inventory, pricing, and preset bouquets so the shop stays up to date.

**Documentation:** No

**Tools:** No

**Considerations:** none

**Credentials:** none

**Acceptance Criteria:**

- [ ] Flowers management: list, add, edit, delete flowers with name, description, price per stem, available colors, category, in-stock toggle
- [ ] Categories management: list, add, edit, delete flower categories
- [ ] Preset bouquets management: list, add, edit, delete presets with name, description, price, included flowers/colors/quantities, image
- [ ] Image upload for flowers and presets (stored locally in `/public/uploads/` for now)
- [ ] Delivery settings: manage blocked dates (holidays), toggle same-day availability, adjust delivery tier pricing
- [ ] Bulk in-stock / out-of-stock toggle for seasonal flowers
- [ ] Out-of-stock flowers hidden from customer storefront but visible in admin
- [ ] Typecheck passes
- [ ] Lint passes
- [ ] Verify in browser

## Functional Requirements

- FR-1: PostgreSQL database running in Docker with Prisma ORM
- FR-2: Flower catalog with categories, colors, and pricing per stem
- FR-3: Preset bouquets with predefined flower combinations
- FR-4: Custom bouquet builder allowing individual flower selection by type, color, and quantity
- FR-5: Preset bouquets can be loaded into the builder as starting points for customization
- FR-6: Packaging/wrapper style selection per bouquet
- FR-7: Handwritten note via typed text or HTML Canvas drawing (saved as PNG)
- FR-8: Shopping cart with Zustand state management and localStorage persistence
- FR-9: Delivery scheduling with standard, express, and same-day tiers
- FR-10: Guest checkout with optional post-purchase account creation
- FR-11: Stripe payment processing (test mode for local dev)
- FR-12: Order confirmation page and email via Resend
- FR-13: Admin dashboard with order management and status tracking
- FR-14: Admin product/inventory management (flowers, categories, presets, pricing)
- FR-15: Admin delivery settings (blocked dates, pricing, same-day toggle)
- FR-16: NextAuth.js authentication with credentials provider
- FR-17: Responsive design for mobile, tablet, and desktop

## Non-Goals (Out of Scope)

- No real delivery logistics integration (GPS tracking, driver app, etc.)
- No multi-store / franchise support
- No subscription or recurring order functionality
- No customer reviews or ratings
- No loyalty program or discount codes (can be added later)
- No internationalization or multi-currency
- No social media login (just email/password for now)
- No cloud deployment — everything runs locally via Docker
- No real-time order tracking for customers (just status updates)
- No inventory quantity tracking (just in-stock / out-of-stock toggle)
- No automated email marketing or abandoned cart emails

## Design Considerations

- **Aesthetic:** Warm, inviting, floral. Soft pinks (#F9E4E4), sage greens (#C8D5B9), cream (#FFF8F0), with pops of rose (#D4697A) for CTAs
- **Typography:** Elegant serif for headings (e.g., Playfair Display), clean sans-serif for body (e.g., Inter)
- **Imagery:** Large, high-quality flower photos. Placeholder images from Unsplash for MVP
- **Bouquet Builder:** Should feel playful and interactive — think drag-and-drop feel with smooth transitions
- **Mobile First:** Bouquet builder needs to work well on phones (flower selection as bottom sheet or accordion)
- **Admin:** Clean, functional — shadcn/ui defaults are fine, doesn't need to be fancy

## Technical Considerations

- **Framework:** Next.js 14 with App Router
- **Database:** PostgreSQL 16 via Docker Compose, managed with Prisma
- **Auth:** NextAuth.js with credentials provider, admin role stored in User model
- **State:** Zustand for client-side cart and builder state with localStorage persistence
- **Payments:** Stripe in test mode — use `pk_test_*` and `sk_test_*` keys
- **Email:** Resend — graceful fallback to console logging when no API key configured
- **Images:** Local file storage in `/public/uploads/` (no S3 or cloud storage needed)
- **Canvas:** HTML Canvas API for handwritten notes, saved as base64 PNG
- **Dev Port:** 4002 (configured in project.json)

## Credential & Service Access Plan

| Service | Credential Type | Needed For | Request Timing | Fallback if Not Available |
|---------|-----------------|------------|----------------|---------------------------|
| Stripe | Secret + Publishable API keys | US-009 (payments) | after-initial-build | Build full UI and checkout flow; use mock payment success for testing |
| Resend | API key | US-010 (emails) | after-initial-build | Log email content to console; skip actual send |

## Scope Considerations

- **local-dev** (relevant): All infrastructure runs in Docker. PostgreSQL via Docker Compose. No cloud services required. Stripe and Resend have graceful local fallbacks.
- **image-handling** (relevant): Product images stored locally in `/public/uploads/`. Seed data uses placeholder images. No CDN or cloud storage for MVP.

## Definition of Done

This PRD is complete when:

1. All 12 user stories pass their acceptance criteria
2. The app runs fully locally with `docker compose up -d db && npm run dev`
3. A customer can: browse flowers → build or select a bouquet → add a handwritten note → choose delivery → pay (Stripe test mode) → receive confirmation
4. An admin can: log in → view dashboard → manage orders → manage products and delivery settings
5. All TypeScript types are strict, no `any` types in business logic
6. Lint passes with zero warnings
7. Seed data provides a realistic demo experience (7+ flower types, 3+ presets, sample colors)
8. Cart persists across page refreshes via localStorage
9. Mobile-responsive across all customer-facing pages
10. Stripe webhook properly updates order status

## Success Metrics

- Customer can complete full purchase flow (browse → build → checkout → confirm) in under 5 minutes
- Custom bouquet builder loads and responds to interactions within 200ms
- Admin can process an order (view → update status) in under 30 seconds
- Page load time under 2 seconds on localhost

## Open Questions

- Should there be a "favorites" or "wishlist" feature for logged-in users? (deferred to v2)
- Should the handwritten note canvas support undo/redo beyond single undo? (start with single undo, expand if needed)
- What flower images should we use for seed data? (Unsplash placeholders for now)
