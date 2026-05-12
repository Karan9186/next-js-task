# Next.js Auth Dashboard

Protected dashboard built with Next.js App Router, TypeScript, Tailwind, and TanStack Table.

## Features

- Mock login through `POST /api/login`
- HTTP-only cookie session
- Middleware protection for `/dashboard`, `/reports`, and `/api/users`
- Logout through `POST /api/logout`
- Server-side users table with pagination, sorting, and filtering
- Loading, empty, and friendly error states
- Additional protected static page at `/reports`

## Demo Credentials

```txt
Email: admin@example.com
Password: password123
```

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Useful Scripts

```bash
npm run dev
npm run build
npm run lint
npm run format
npm run format:check
```

## API

### `POST /api/login`

Accepts:

```json
{
  "email": "admin@example.com",
  "password": "password123"
}
```

Sets the `next_task_token` HTTP-only cookie when credentials are valid.

### `POST /api/logout`

Clears the auth cookie.

### `GET /api/users`

Protected endpoint. Returns `401` when the auth cookie is missing or invalid.

Query params:

- `page`
- `limit`
- `sortBy` (`id`, `name`, `email`)
- `order` (`asc`, `desc`)
- `search`

Example:

```bash
curl "http://localhost:3000/api/users?page=1&limit=10&sortBy=name&order=asc&search=maya"
```

## Implementation Notes

The dashboard page reads URL query parameters in a server component, applies filtering, sorting, and pagination in `src/lib/users.ts`, then renders a reusable `UsersTable` component. Client controls update the URL, which asks the server for the next table slice.

Authentication is intentionally mocked for the task. The session token is stored in an HTTP-only cookie, and route protection is centralized in `middleware.ts`.

## Vercel Deployment

Push the repository to GitHub, import it in Vercel, and deploy with the default Next.js settings.
