# PRD: Internationalization (EN/RO) + RON Currency + Typo Fixes

## Introduction

Beky's Flower Boutique serves a Romanian market and needs full internationalization support. The entire site — storefront, admin panel, and emails — must be available in both English and Romanian, with URL-based language routing (`/en`, `/ro`). Prices should default to Romanian Lei (RON) with an optional USD toggle. The brand name typo ("Bootique" → "Boutique") and any other misspellings must be corrected as a prerequisite.

This PRD also adapts the address/delivery form to support both Romanian and US formats, auto-detected by language.

## Goals

- Fix "Bootique" → "Boutique" typo across the entire codebase (brand name, metadata, config, docs)
- Audit and fix all other user-facing misspellings
- Add full i18n infrastructure with `next-intl` and URL-based locale routing (`/en`, `/ro`)
- Extract ~450+ hardcoded English strings into translation dictionaries
- Translate all strings to Romanian
- Consolidate all price formatting through a single locale-aware `formatPrice()` utility
- Convert all USD prices to RON at a fixed rate (~4.5 RON/USD), allowing Beky to adjust later via admin
- Add a currency toggle (RON default, USD optional) visible in the header
- Add a language switcher in the header (EN/RO flag toggle)
- Adapt address form to Romanian format when language is RO (județ, cod poștal) and US format when EN
- Localize date/time formatting across all pages
- Localize email templates for both languages

## User Stories

### US-001: Fix Brand Name Typo and Spelling Audit

**Description:** As a site visitor, I want the brand name spelled correctly ("Boutique" not "Bootique") and all user-facing text free of misspellings so the shop looks professional.

**Documentation:** No

**Tools:** No

**Considerations:** none

**Credentials:** none

**Acceptance Criteria:**

- [ ] All instances of "Bootique" replaced with "Boutique" across src/, docs/, config files, package.json, docker-compose, .env files, prisma/seed
- [ ] Audit all user-facing strings for other misspellings and fix them
- [ ] Brand name consistent everywhere: "Beky's Flower Boutique"
- [ ] Metadata (page titles, OG tags) updated
- [ ] Typecheck passes
- [ ] Lint passes
- [ ] Verify in browser

### US-002: i18n Infrastructure Setup (next-intl + Locale Routing)

**Description:** As a developer, I need i18n infrastructure so all pages support English and Romanian via URL-based routing.

**Documentation:** No

**Tools:** No

**Considerations:** none

**Credentials:** none

**Acceptance Criteria:**

- [ ] Install and configure `next-intl` (or equivalent App Router-compatible i18n library)
- [ ] Add `[locale]` segment to App Router: `/en/...` and `/ro/...`
- [ ] Root `/` redirects to `/ro` (Romanian default) or uses Accept-Language header detection
- [ ] Middleware handles locale detection, redirect, and cookie persistence
- [ ] Create translation file structure: `messages/en.json` and `messages/ro.json`
- [ ] Add `useTranslations()` hook pattern available in all client and server components
- [ ] Existing pages render without regressions under `/en` routes
- [ ] Language switcher placeholder in header (functional routing, styled in US-003)
- [ ] Typecheck passes
- [ ] Lint passes
- [ ] Verify in browser — navigate between /en and /ro without errors

### US-003: Language Switcher + Currency Toggle UI

**Description:** As a customer, I want to switch between English and Romanian and between RON and USD so I can browse in my preferred language and currency.

**Documentation:** No

**Tools:** No

**Considerations:** none

**Credentials:** none

**Acceptance Criteria:**

- [ ] Language switcher in header with EN/RO flag icons or labels
- [ ] Switching language navigates to equivalent page in other locale (e.g., `/ro/shop` → `/en/shop`)
- [ ] Language preference persisted in cookie
- [ ] Currency toggle (RON / USD) in header near language switcher
- [ ] Currency preference persisted in localStorage
- [ ] Both controls work on mobile (hamburger menu)
- [ ] Typecheck passes
- [ ] Lint passes
- [ ] Verify in browser

### US-004: Extract and Translate Storefront Strings (Layout + Homepage + Static Pages)

**Description:** As a Romanian customer, I want to browse the homepage, about page, and contact page in Romanian so I understand the content in my language.

**Documentation:** No

**Tools:** No

**Considerations:** none

**Credentials:** none

**Acceptance Criteria:**

- [ ] Header strings extracted: nav labels, brand name, cart label, user menu items
- [ ] Footer strings extracted: contact info, copyright, nav links, tagline
- [ ] Homepage strings extracted: hero heading, description, CTA buttons, feature cards
- [ ] About page strings extracted: all headings and paragraphs
- [ ] Contact page strings extracted: headings, contact details, store hours
- [ ] All extracted strings have Romanian translations in `messages/ro.json`
- [ ] Pages render correctly in both /en and /ro
- [ ] Typecheck passes
- [ ] Lint passes
- [ ] Verify in browser — switch language on each page

### US-005: Extract and Translate Shop + Catalog Strings

**Description:** As a Romanian customer, I want to browse the flower catalog in Romanian, with filters, labels, and product descriptions in my language.

**Documentation:** No

**Tools:** No

**Considerations:** none

**Credentials:** none

**Acceptance Criteria:**

- [ ] Shop page strings extracted: headings, filter labels (category, price range, sort options), empty state
- [ ] Flower card and bouquet card strings extracted: "Add to Cart", "stems", price labels, "View Details"
- [ ] Bouquet detail page strings extracted: description, composition table, "Add to Cart"
- [ ] Category names translated (Fresh Flowers, Arrangements, etc.)
- [ ] Color names translated
- [ ] Flower names and descriptions: keep botanical names, translate descriptions
- [ ] Loading skeleton labels translated
- [ ] All strings have Romanian translations
- [ ] Typecheck passes
- [ ] Lint passes
- [ ] Verify in browser

### US-006: Extract and Translate Custom Builder + Note Strings

**Description:** As a Romanian customer, I want to build a custom bouquet and write notes with all instructions in Romanian.

**Documentation:** No

**Tools:** No

**Considerations:** none

**Credentials:** none

**Acceptance Criteria:**

- [ ] Flower picker strings extracted: search placeholder, filter labels, "Add" button, stem count
- [ ] Bouquet summary strings extracted: "Your Bouquet", total, packaging selection, size guide labels
- [ ] Packaging option names and descriptions translated (Classic Paper Wrap, Burlap, Luxury Box, Glass Vase)
- [ ] Size option names translated (Small, Medium, Large, Extra Large)
- [ ] Note composer strings extracted: tab labels (No Note / Type / Draw), placeholder text, character count, canvas controls (color, thickness, undo, clear)
- [ ] Card preview strings translated
- [ ] Validation messages translated ("Minimum 3 stems required")
- [ ] All strings have Romanian translations
- [ ] Typecheck passes
- [ ] Lint passes
- [ ] Verify in browser

### US-007: Extract and Translate Cart Strings

**Description:** As a Romanian customer, I want to manage my cart with all labels and buttons in Romanian.

**Documentation:** No

**Tools:** No

**Considerations:** none

**Credentials:** none

**Acceptance Criteria:**

- [ ] Cart sheet strings extracted: title, empty state, item labels, quantity, remove, checkout button
- [ ] Cart page strings extracted: headings, edit button, "Continue Shopping"
- [ ] Order summary strings extracted: subtotal, delivery, total, "Proceed to Checkout"
- [ ] Confirmation dialogs translated ("Remove this item?")
- [ ] All strings have Romanian translations
- [ ] Typecheck passes
- [ ] Lint passes
- [ ] Verify in browser

### US-008: Extract and Translate Checkout + Delivery Strings

**Description:** As a Romanian customer, I want to complete checkout in Romanian with delivery options, address form, and payment form in my language.

**Documentation:** No

**Tools:** No

**Considerations:** none

**Credentials:** none

**Acceptance Criteria:**

- [ ] Step indicator strings translated (Delivery, Review, Payment)
- [ ] Delivery type names and descriptions translated (Standard, Express, Same-Day)
- [ ] Time slot names translated (Morning, Afternoon, Evening)
- [ ] Calendar component: day names and month names localized
- [ ] Address form labels translated; Romanian format when locale is RO (județ dropdown, cod poștal 6-digit, RO phone format +40...)
- [ ] US format when locale is EN (state dropdown, ZIP 5-digit, US phone format)
- [ ] Contact form strings translated (email, phone, guest info)
- [ ] Review step strings translated
- [ ] Payment form strings translated (card number, expiry, CVC, test card info)
- [ ] Validation error messages translated for all form fields
- [ ] All strings have Romanian translations
- [ ] Typecheck passes
- [ ] Lint passes
- [ ] Verify in browser — complete full checkout flow in /ro

### US-009: Extract and Translate Auth + Orders Strings

**Description:** As a Romanian customer, I want to log in, register, and view order history in Romanian.

**Documentation:** No

**Tools:** No

**Considerations:** none

**Credentials:** none

**Acceptance Criteria:**

- [ ] Login dialog strings translated (email, password, submit, error messages)
- [ ] Register dialog strings translated
- [ ] User menu strings translated (My Orders, Sign Out)
- [ ] Order history page strings translated (headings, empty state, sign-in prompt, status labels)
- [ ] Order confirmation page strings translated (success message, order details, print button, "Create Account" offer)
- [ ] All strings have Romanian translations
- [ ] Typecheck passes
- [ ] Lint passes
- [ ] Verify in browser

### US-010: Extract and Translate Admin Panel Strings

**Description:** As Beky (admin), I want the admin panel available in Romanian so I can manage the shop in my preferred language.

**Documentation:** No

**Tools:** No

**Considerations:** none

**Credentials:** none

**Acceptance Criteria:**

- [ ] Admin sidebar navigation translated
- [ ] Dashboard strings translated: stats labels, recent orders heading, table headers
- [ ] Orders page strings translated: filters, search, table headers, status labels
- [ ] Order detail page strings translated: status timeline, customer info, items table
- [ ] Products page strings translated: table headers, search, filter, bulk actions, form labels
- [ ] Categories page strings translated
- [ ] Presets page strings translated: table, form, flower builder labels
- [ ] Delivery settings page strings translated
- [ ] Status transition labels and confirmation dialogs translated
- [ ] All strings have Romanian translations
- [ ] Typecheck passes
- [ ] Lint passes
- [ ] Verify in browser

### US-011: Currency System — RON Default + USD Toggle

**Description:** As a customer, I want to see prices in Romanian Lei by default, with the option to switch to USD, so I understand costs in my local currency.

**Documentation:** No

**Tools:** No

**Considerations:** none

**Credentials:** none

**Acceptance Criteria:**

- [ ] Refactor `src/lib/format.ts` to be locale-aware and currency-aware: `formatPrice(amount, locale, currency)`
- [ ] Consolidate ALL raw `$` + `.toFixed(2)` patterns (~15+ files) to use the centralized `formatPrice()`
- [ ] Convert hardcoded USD prices to RON at fixed rate (1 USD ≈ 4.5 RON), stored as base RON values
- [ ] USD prices calculated from RON base when USD currency selected (reverse conversion)
- [ ] Currency store (Zustand) with RON/USD toggle, persisted in localStorage
- [ ] All flower prices, packaging prices, delivery fees, cart totals, order totals display in selected currency
- [ ] RON format: `123,45 lei` — USD format: `$123.45`
- [ ] Free delivery threshold updated for RON
- [ ] Admin panel prices show RON (admin always works in base currency)
- [ ] Mock Stripe payment route updated: sends `currency: 'ron'` when RON selected, `'usd'` when USD
- [ ] Email template uses order's currency
- [ ] Typecheck passes
- [ ] Lint passes
- [ ] Verify in browser — prices consistent across all pages in both currencies

### US-012: Localize Date/Time Formatting

**Description:** As a Romanian customer, I want dates and times shown in Romanian format (e.g., "10 martie 2026", "14:30") so they feel natural.

**Documentation:** No

**Tools:** No

**Considerations:** none

**Credentials:** none

**Acceptance Criteria:**

- [ ] Create centralized `formatDate()` and `formatTime()` utilities that accept locale
- [ ] Replace all hardcoded `'en-US'` locale strings in `toLocaleDateString()` and `toLocaleTimeString()` calls (~8 files)
- [ ] Romanian dates: "10 martie 2026" format, Romanian day/month names
- [ ] English dates: "March 10, 2026" format
- [ ] Calendar component in checkout: Romanian day/month names when locale is RO
- [ ] Admin order timestamps localized
- [ ] Email template dates localized to order's locale
- [ ] Typecheck passes
- [ ] Lint passes
- [ ] Verify in browser

### US-013: Localize Email Templates

**Description:** As a Romanian customer, I want order confirmation emails in Romanian when I ordered in Romanian, so the experience is consistent.

**Documentation:** No

**Tools:** No

**Considerations:** none

**Credentials:** none

**Acceptance Criteria:**

- [ ] Email template renders in the locale used during checkout (stored with order)
- [ ] All email strings extracted and translated (subject line, headings, labels, footer)
- [ ] Email `formatPrice()` uses order's currency (RON or USD)
- [ ] Email `formatDate()` uses order's locale
- [ ] Remove duplicate `formatPrice` from email template — use shared utility
- [ ] Test email output in both languages (console fallback)
- [ ] Typecheck passes
- [ ] Lint passes

## Functional Requirements

- FR-1: Install `next-intl` and configure `[locale]` routing with middleware
- FR-2: Root `/` redirects to `/ro` by default (or uses Accept-Language detection)
- FR-3: All ~52 files with hardcoded strings refactored to use `useTranslations()` or `getTranslations()`
- FR-4: Translation dictionaries in `messages/en.json` and `messages/ro.json` with ~450+ keys
- FR-5: Language switcher in header navigates between `/en/...` and `/ro/...`, persists choice in cookie
- FR-6: Currency toggle (RON/USD) in header, persists in localStorage via Zustand store
- FR-7: Single `formatPrice(amount, locale, currency)` function used everywhere — no raw `$` formatting
- FR-8: Base prices stored in RON; USD calculated via fixed conversion rate (configurable)
- FR-9: Address form adapts to locale: RO = județ/cod poștal/+40, EN = state/ZIP/US phone
- FR-10: All date/time formatting uses locale-aware utilities
- FR-11: Email templates rendered in order's locale and currency
- FR-12: "Bootique" → "Boutique" in all files (code, config, docs, DB references)

## Non-Goals

- No third language support beyond EN/RO (infrastructure supports adding more later)
- No server-side locale detection from IP/geo — just Accept-Language header + cookie
- No real-time exchange rate fetching — fixed rate with admin override later
- No translated SEO metadata beyond page titles (full SEO i18n is a future enhancement)
- No translated flower images or visual content
- No CMS for managing translations — JSON files are sufficient for MVP
- No pluralization rules beyond simple singular/plural (Romanian has complex plural forms — use basic approach for now)

## Design Considerations

- Language switcher: small flag icons (🇷🇴 / 🇬🇧) or text labels (RO / EN) in the header, to the left of the cart icon
- Currency toggle: small text toggle (RON / USD) next to language switcher
- On mobile: both controls visible in hamburger menu
- Romanian text may be ~15-20% longer than English — ensure layouts handle text expansion
- Use the existing floral color palette — no design changes needed

## Technical Considerations

- **Framework:** Next.js 14 (App Router) — `next-intl` is the recommended i18n library for App Router
- **Routing:** `[locale]` dynamic segment wrapping all routes; middleware for detection/redirect
- **Translation files:** `messages/en.json` and `messages/ro.json` — flat or nested key structure
- **Server Components:** `next-intl` supports both Server and Client components via `getTranslations()` and `useTranslations()`
- **Currency conversion rate:** Store as a constant in `src/lib/currency.ts` — can be made admin-configurable later
- **Price storage:** All base prices converted to RON in data files. USD is a display-only conversion.
- **Address form:** Conditional field sets based on locale, with separate validation schemas
- **Breaking change:** All routes gain `/en` or `/ro` prefix — existing bookmarks to `/shop` will redirect

## Success Metrics

- All pages render without errors in both /en and /ro
- Full checkout flow completable in Romanian
- All prices display correctly in both RON and USD
- No remaining hardcoded English strings in Romanian view
- No remaining raw `$` + `.toFixed(2)` patterns in codebase

## Open Questions

- ~~Should flower names stay in English/Latin in both languages, or have Romanian common names?~~ **Resolved:** Use Romanian common names in RO (Trandafiri, Lalele, Crini, etc.) and English in EN
- ~~What is the preferred RON conversion rate?~~ **Resolved:** Default 4.5 RON = 1 USD, stored as configurable constant
- ~~Should the admin panel default to Romanian or follow the same language detection?~~ **Resolved:** Follow same language detection as storefront

## Credential & Service Access Plan

No external credentials required for this PRD. All work uses existing mock infrastructure.

## Definition of Done

The PRD is complete when:

1. Zero instances of "Bootique" remain in the codebase
2. Every user-facing page renders fully in Romanian when accessed via `/ro/...`
3. Every user-facing page renders fully in English when accessed via `/en/...`
4. Language switcher correctly navigates between locales while preserving the current page
5. Currency toggle switches all displayed prices between RON and USD
6. No raw `$` + `.toFixed(2)` price formatting remains — all prices flow through `formatPrice()`
7. Address form shows Romanian fields (județ, cod poștal) in RO and US fields (state, ZIP) in EN
8. All dates/times render in locale-appropriate format
9. Email confirmations send in the locale used during checkout
10. `npm run typecheck`, `npm run lint`, and `npm run build` all pass
11. Full checkout flow completable in both languages without English strings leaking into Romanian view
