# Project Name

Modern Full-Stack App (TanStack Start + Prisma + Better Auth)

## Stack

This project uses a modern, type-safe full-stack architecture built around TanStack Start:

**Frontend + Server Framework**
	•	TanStack Start (File-based routing, server functions, server components, middleware)
	•	React 19

**Backend**
	•	Prisma ORM
	•	PostgreSQL
	•	Redis (optional caching / sessions)

**Authentication**
	•	Better Auth
	•	Username + email/password auth enabled
	•	Secure session-based authentication
	•	Server-side middleware protection

**Validation**
	•	Zod schema validation
	•	Input DTOs for strong typing

⸻

# Setup Instructions

1. Install dependencies

```bash
pnpm install
```

2. Environment variables

Create .env at the project root:

```bash
DATABASE_URL="postgresql://postgres:password@localhost:5432/mydb"
SESSION_SECRET="your-long-random-secret"
```

3. Run Prisma setup

```bash
pnpm prisma migrate dev
pnpm prisma generate
```

⸻

# Development

Start the dev server

```bash
pnpm dev
```

> **NOTE:** This starts TanStack Start with hot reloading, server functions, and file-based routing.

⸻

# Authentication Model

This project uses Better Auth:
	•	Sessions stored in your database
	•	Uses secure cookies (HTTP-only, signed)
	•	Provides APIs like:
	•	`auth.api.signUpEmail`
	•	`auth.api.signInUsername`
	•	`auth.api.getSession`
	•	`auth.api.updateUser`

Auth Flow:
	1.	Client submits credentials to authRpc.signIn or signUp
	2.	Better Auth issues a session + sets a secure cookie
	3.	Next requests are auto-authenticated using middleware
	4.	Middleware injects context.user for server routes

⸻

# RPC Pattern

Server functions live in:

```
src/server/rpc/*
```

They use:
	•	Zod schemas for validation
	•	TanStack Start’s createServerFn for server execution
	•	DTOs for clarity

Example patterns:
	•	authRpc.ts for login/signup
	•	userRpc.ts for profile updates
	•	itemRpc.ts for domain/business logic

⸻

# Tech Philosophy

This project uses a simple, predictable, explicit architecture:

✔ Lean API surface

No bloated controllers or frameworks — simple functions.

✔ Server-first

All mutations and sensitive operations happen server-side.

✔ Type-Safe

Zod + Prisma + DTOs ensure safe boundaries.

✔ Framework-Agnostic

Prisma, Redis, Zod, Better Auth do not lock you in.

✔ Scalable

You can expand to more features without architectural rewrites.

⸻

# Build for Production

```bash
pnpm build
```

Start production server:

```bash
pnpm start
```

⸻

# License

MIT

⸻
