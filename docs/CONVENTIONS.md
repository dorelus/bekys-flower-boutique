# Beky's Flower Boutique — Conventions

## Code Style

- Use TypeScript strict mode
- Prefer `const` over `let`; never use `var`
- Use named exports over default exports
- Use arrow functions for callbacks
- Use `async/await` over `.then()` chains

## File Structure

```
src/
  app/              # Next.js App Router pages
  components/       # Reusable UI components
    ui/             # shadcn/ui primitives
  lib/              # Shared utilities, db client, helpers
  server/           # Server-side logic (actions, API)
  types/            # Shared TypeScript types
  stores/           # Zustand stores
prisma/
  schema.prisma     # Database schema
  seed.ts           # Seed data
docker-compose.yml  # At project root
```

## Naming

- Components: PascalCase (`FlowerCard.tsx`)
- Utilities/hooks: camelCase (`useCart.ts`, `formatPrice.ts`)
- API routes: kebab-case (`/api/orders/[id]/route.ts`)
- Database models: PascalCase singular (`Flower`, `Order`, `CartItem`)

## Component Patterns

- Use Server Components by default; add `"use client"` only when needed
- Co-locate component styles with Tailwind classes
- Use shadcn/ui as the base component library
- Keep components small and composable

## Database

- All migrations via Prisma
- Local PostgreSQL runs in Docker
- Seed data should include sample flowers, categories, and colors

## Testing

- Unit tests with Jest + React Testing Library
- Test business logic (pricing, cart calculations) thoroughly
- E2E tests for critical flows (browse → customize → checkout)
