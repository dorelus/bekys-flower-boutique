# Cross-Cutting Decisions

## Session: prd-i18n-ron-currency

### Brand Name
- Correct spelling: **Beky's Flower Boutique** (not "Bootique")
- Fix in all src/, config, docs, prisma, package.json, docker-compose, .env

### i18n Architecture
- Library: next-intl (App Router compatible)
- Routing: URL-based /en, /ro segments
- Default locale: Romanian (ro)
- Translation files: messages/en.json, messages/ro.json

### Currency
- Base currency: RON (all prices stored in RON)
- Conversion rate: 4.5 RON = 1 USD (fixed rate)
- RON format: 123,45 lei
- USD format: $123.45
- Toggle persisted in localStorage

### Romanian Translations
- Flower names: Romanian common names (Trandafiri, Lalele, Crini, etc.)
- Address form: auto-detect by locale (județ/cod poștal for RO, state/ZIP for US)
- Admin follows same language detection as storefront
