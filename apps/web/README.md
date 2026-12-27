# Web App (`apps/web`)

Next.js (App Router) frontend and API routes for Algorithmic Arena.

## Main Routes

- `/` — Landing page
- `/problems` — Practice problem list
- `/problem/[problemId]` — Problem statement, Monaco editor, submit & submissions tab
- `/contests` — Upcoming and past contests
- `/contest/[id]` — Contest overview and problem list
- `/contest/[id]/problem/[problemId]` — Problem view tied to a contest
- `/standings` and `/standings/[contestId]` — Contest leaderboards

## API Routes

- `/api/auth/[...nextauth]` — NextAuth credentials authentication
- `/api/submission` — `POST` to submit code to Judge0, `GET ?id=` to poll status
- `/api/submission/bulk` — `GET ?problemId=` to fetch recent user submissions

## Development

Make sure `apps/web/.env` is configured (`DATABASE_URL`, `NEXTAUTH_URL`, `NEXTAUTH_SECRET`, `JWT_SECRET`, `MOUNT_PATH`), then run:

```bash
yarn dev
```

Runs on [http://localhost:3000](http://localhost:3000).
