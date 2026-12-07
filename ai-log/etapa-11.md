# Stage 11: AI Log

## Tools
- Google Gemini

## Conversations

https://share.gemini.google/vJyl3IWQxDHk

## Key Requests

### 1. Implementing JWT Authentication and Data Ownership (Backend & Frontend)
- **Asked:** To analyze the Stage 11 requirements and adapt JWT authentication, password hashing, route protection, and per-user data isolation to my "HotelFlow" project (`/rezervari`), starting from my Stage 10 files (`schema.sql`, `server.js`, `app.js`, `routes/rezervari.js`, `api.js`, `main.jsx`, `App.jsx`, `Layout.jsx`, and CSS).
- **Got:** Complete implementation for `backend/src/routes/auth.js` (`/register`, `/login`, `/me`), `backend/src/middleware/auth.js` (`requireAuth`), updated `backend/src/server.js` (checking `JWT_SECRET` length >= 32), `backend/src/app.js`, `backend/src/routes/rezervari.js` (replacing `DEMO_USER_ID` with `req.user.id` in all queries), and `database/schema.sql` (two demo users with separate reservations), plus the frontend files (`AuthContext.jsx`, `ProtectedRoute.jsx`, `LoginPage.jsx`, `RegisterPage.jsx`, `AuthForm.module.css`, and updated `api.js`, `main.jsx`, `App.jsx`, `Layout.jsx`, and `Layout.module.css`).
- **Changed or rejected:** I generated my own random `JWT_SECRET` for `backend/.env` and a real bcrypt hash (`$2b$10$...`) for `parola123` in `database/schema.sql`. I also adapted `AuthForm.module.css` and `Layout.module.css` to use my existing dark neon / light theme CSS variables instead of the guide's hardcoded colors, while keeping all required `data-testid` attributes (`login-email`, `login-password`, `login-error`, `login-submit`, `logout`).

### 2. Debugging Startup Checks, Demo Hashes, `curl` Tests, and Documentation
- **Asked:** Help troubleshooting why the backend refused to start (`JWT_SECRET lipseste sau e prea scurt`), why `/auth/login` returned `401` and `$TOKEN` evaluated to `undefined` during `curl` testing, why Git Bash threw `command not found` with `[200~`, verifying browser behavior across users (`Ana Demo`, `Bogdan Demo`, and a newly registered account `Jara`) and `npm run lint`, and drafting the Stage 11 `README.md` section and checklist.
- **Got:** Instructions to add `JWT_SECRET` and `JWT_EXPIRES_IN` to `backend/.env`, save `database/schema.sql` with the real bcrypt hash before resetting the Docker volume (`docker compose down -v && docker compose up -d`), run clean single-line `curl` commands without bracketed-paste characters, confirm that `404` on `/rezervari/1` for Bogdan is the expected ownership rule, and prepare the Stage 11 `README.md` updates and checklist template.

## What I Learned / What Did Not Work

I learned how `bcryptjs` hashes passwords with an automatic salt (cost 10) and verifies logins via `bcrypt.compare` without decrypting, how JWTs are signed with `JWT_SECRET` and validated in the `requireAuth` middleware, and why authorization must live on the server: `user_id` always comes from `req.user.id` (never from `req.body`), invalid login attempts return `401` with the same generic message regardless of whether the email or password was wrong, and accessing another user's reservation returns `404` instead of `403`. On the frontend, I understood how React Context (`AuthContext`) stores the current user, re-validates the saved token on page refresh via `/auth/me`, protects private routes with `ProtectedRoute` while preserving the original destination (`location.state.from`), and attaches `Authorization: Bearer <token>` automatically in `api.js` (along with the security trade-off of storing tokens in `localStorage` vs `httpOnly` cookies).

What did not work initially: starting the backend failed with `JWT_SECRET lipseste sau e prea scurt` because I had not yet added the generated secret to `backend/.env`. My first `curl` login tests returned `401` and `TOKEN=undefined` because `database/schema.sql` still contained the `<HASH_BCRYPT_PAROLA123>` placeholder (I had forgotten to save the file before resetting Docker); saving the real `$2b$10$...` hash and running `docker compose down -v && docker compose up -d` fixed it and returned `HTTP 200` with a valid token. Multi-line pasting in Git Bash also inserted bracketed-paste escape sequences (`[200~` and `~`), causing `command not found` and leaving `$TOKEN` stale; running clean single-line commands fixed it and confirmed `200` on Ana's reservations and `404` on Bogdan's reservation (`GET` and `DELETE /rezervari/4`). Finally, logging in as Bogdan while still on `/rezervari/1` displayed `"Rezervarea nu a putut fi incarcata: Rezervarea nu exista"`, which looked like an error at first, but confirmed the `404` ownership check since reservation `1` belongs to Ana.