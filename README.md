# Remote JobBoard

Fullstack remote job board built with Next.js, Prisma, and PostgreSQL. Syncs listings from the Remotive API.

**Live:** [job-visa.netlify.app](https://job-visa.netlify.app)

## Stack

- Next.js 16
- Prisma 7 + PostgreSQL
- Tailwind CSS

## Setup

```bash
npm install
```

Create a `.env` file:

```
DATABASE_URL=your_postgres_connection_string
```

```bash
npx prisma migrate dev
npm run dev
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server |
| `npm run build` | Generate Prisma client and build |
| `npx tsx prisma/seed.ts` | Seed sample job |

## Sync jobs

```
GET /api/sync/jobs
```

## Compare remote listings locally

Run `npx tsx scripts/preview-remote.ts` to compare Remotive with the free US
sample from The [Jobs API](https://thejobsapi.com/). It checks remote listings
against the job schema without a key, database writes or AI calls.

`alsoOnRemotive` means the company and title match after ignoring case and extra
spaces. It's a clue for manual review. A US remote job can still restrict where
you live, and the shared sample of 500 US jobs changes daily.
