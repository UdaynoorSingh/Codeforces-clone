# Algorithmic Arena

A competitive programming platform built as a TypeScript monorepo with Next.js, Express, Prisma, PostgreSQL, and Judge0.

Users can browse problems, write solutions in the browser (C++, JavaScript, Rust), submit code for evaluation, participate in timed contests, and view contest leaderboards.

## Project Structure

- `apps/web` — Next.js app (frontend UI + API routes for auth and submissions)
- `apps/submission-webhook` — Express server that receives Judge0 callbacks and updates submission/contest results
- `apps/boilerplate-generator` — Reads each problem's `Structure.md` and generates partial starter code (`boilerplate/`) and full runner wrappers (`boilerplate-full/`)
- `apps/leaderboard-generator` — Script that computes and stores contest rankings from `ContestSubmission` records
- `apps/problems` — Problem statements (`Problem.md`), schemas (`Structure.md`), generated boilerplates, and test cases (`two-sum`, `max-element`, `classroom`)
- `packages/db` — Shared Prisma schema, migrations, seed script, and client
- `packages/common` — Shared language mappings and Zod validation schemas
- `packages/ui` — Shared React UI components
- `packages/eslint-config` / `packages/typescript-config` — Shared lint and TS configs

## Tech Stack

- **Frontend / API:** Next.js 16, React 19, Tailwind CSS, Monaco Editor, NextAuth
- **Database:** PostgreSQL with Prisma ORM
- **Code Execution:** Judge0 + Express callback webhook
- **Tooling:** Turborepo, Yarn workspaces, TypeScript

## Local Setup

1. **Install dependencies:**
   ```bash
   yarn install
   ```

2. **Start PostgreSQL (Docker):**
   ```bash
   docker run -d --name algorithmic-arena-db \
     -e POSTGRES_USER=postgres \
     -e POSTGRES_PASSWORD=postgres \
     -e POSTGRES_DB=algorithmic_arena \
     -p 5432:5432 postgres:16-alpine
   ```

3. **Create `.env` files:**
   - `packages/db/.env`:
     ```env
     DATABASE_URL="postgresql://postgres:postgres@localhost:5432/algorithmic_arena"
     ```
   - `apps/web/.env`:
     ```env
     DATABASE_URL="postgresql://postgres:postgres@localhost:5432/algorithmic_arena"
     NEXTAUTH_URL="http://localhost:3000"
     NEXTAUTH_SECRET="your-secret"
     JWT_SECRET="your-jwt-secret"
     JUDGE0_CALLBACK_URL="http://localhost:3001/submission-callback"
     MOUNT_PATH="/absolute/path/to/apps/problems"
     ```
   - `apps/submission-webhook/.env`:
     ```env
     DATABASE_URL="postgresql://postgres:postgres@localhost:5432/algorithmic_arena"
     PORT=3001
     ```

4. **Generate Prisma client, run migrations, and seed languages:**
   ```bash
   yarn --cwd packages/db prisma generate
   yarn --cwd packages/db prisma migrate deploy
   yarn --cwd packages/db db:seed
   ```

5. **Run the web app:**
   ```bash
   yarn --cwd apps/web dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Submitting Code & Leaderboards

- **Webhook (required for code execution with Judge0):**
  ```bash
  yarn --cwd apps/submission-webhook dev
  ```
  Runs on port `3001` (`PUT /submission-callback`).
- **Generate leaderboard for a contest:**
  ```bash
  CONTEST_ID=<contest-id> node apps/leaderboard-generator/dist/index.js
  ```
