# 🔗 Link Shortener

A lightweight, no-login URL shortening service. Paste a URL, get a short link instantly.

## Stack

- **Next.js 16** — App Router, Server Actions, Turbopack
- **Tailwind CSS v4** — CSS-first configuration
- **shadcn/ui** — UI components
- **Prisma** — ORM
- **PostgreSQL** — Database
- **nanoid** — Short ID generation
- **Zod** — Validation

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up the database

Create a PostgreSQL database, then configure:

```bash
cp .env.local .env.local.example
# Edit .env.local with your DATABASE_URL
```

Run the migration:

```bash
npm run db:push        # Push schema to DB (no migration files)
# or
npm run db:migrate     # Create migration files
```

### 3. Start the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Features

- ✅ URL shortening with auto-generated slugs
- ✅ Optional custom slugs
- ✅ Server-side click tracking
- ✅ REST API (`POST /api/links`)
- ✅ Edge runtime redirects (< 100ms)
- ✅ Zod validation (server + client)
- ✅ Responsive, accessible UI

## API

### `POST /api/links`

**Request body:**
```json
{
  "url": "https://example.com/very/long/url",
  "slug": "custom-slug"  // optional
}
```

**201 Response:**
```json
{
  "slug": "custom-slug",
  "shortUrl": "http://localhost:3000/custom-slug",
  "originalUrl": "https://example.com/very/long/url"
}
```

**409 Conflict:** Slug already taken

## Project Structure

```
/
├── app/
│   ├── [slug]/route.ts      ← redirect handler (edge)
│   ├── api/links/route.ts   ← POST API
│   ├── page.tsx             ← landing page
│   ├── not-found.tsx        ← 404 page
│   ├── error.tsx            ← global error boundary
│   ├── layout.tsx
│   └── actions.ts           ← server actions
├── components/
│   ├── ui/                  ← shadcn-style components
│   └── shorten-form.tsx     ← main form + result card
├── lib/
│   ├── prisma.ts
│   ├── validations.ts       ← Zod schemas
│   └── utils.ts
├── prisma/
│   └── schema.prisma
└── .env.local
```

## Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with Turbopack |
| `npm run build` |生产 build |
| `npm run start` | Start production server |
| `npm run db:generate` | Generate Prisma client |
| `npm run db:migrate` | Run migrations |
| `npm run db:push` | Push schema to DB |
| `npm run db:studio` | Open Prisma Studio |
