# Morya Plus Backend

## Local Setup

1. Copy `.env.example` to `.env` and update MySQL credentials.
2. Open MySQL Workbench and run `backend/database/schema.sql`.
3. Install dependencies with `npm install`.
4. Start backend: `npm run dev:backend` (defaults to `http://127.0.0.1:5001`).
5. Start frontend: `npm run dev`.

Create the first admin securely:

1. Set `ADMIN_USERNAME`, `ADMIN_EMAIL`, and a unique 14+ character `ADMIN_PASSWORD` in `.env`.
2. Run `npm run db:create-admin` once.
3. Remove `ADMIN_PASSWORD` from `.env` after the account is created.

The login URL is `/morya_plus_the_admin_access_mp/login`. No default credentials are shipped.

## Deployment Notes

- Host the React build on Vercel or static hosting.
- Host `backend/` on a Node.js server such as Hostinger VPS/Node hosting.
- Set production values for `CLIENT_URL`, `DB_*`, and a unique 32+ character `JWT_SECRET`.
- `VITE_API_URL` is optional when the frontend and API share an origin; otherwise set it to the backend URL.
- Keep `backend/uploads` writable on the backend server.
