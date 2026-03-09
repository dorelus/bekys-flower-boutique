# US-001: Project Scaffolding & Database Setup

## Acceptance Criteria
- Next.js 14 app created with App Router, TypeScript strict mode
- Tailwind CSS configured with a warm, floral color palette
- shadcn/ui initialized with base components (Button, Card, Input, Dialog, Select, Sheet, Badge)
- Prisma configured with PostgreSQL connection
- Docker Compose file with PostgreSQL 16 service on port 5433
- Prisma schema includes initial models: Flower, FlowerCategory, Color, BouquetPreset, BouquetPresetItem, CartItem, Order, OrderItem, User, DeliverySlot
- Seed script populates sample flowers, categories, and colors
- npm run dev starts on port 4002
- docker compose up -d db starts PostgreSQL
- npx prisma migrate dev runs without errors
- npx prisma db seed populates sample data
- Typecheck passes
- Lint passes

## Planned Approach
1. Scaffold Next.js 14 with TypeScript, Tailwind, App Router
2. Configure Tailwind with floral color palette
3. Initialize shadcn/ui with required components
4. Create Docker Compose with PostgreSQL 16
5. Set up Prisma with full schema (all initial models)
6. Create seed script with sample data
7. Verify everything works end-to-end
