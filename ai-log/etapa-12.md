# Stage 12: AI Log

## Tools
- Google Gemini

## Conversations

https://share.gemini.google/cwSiMPfD7ZwK

## Key Requests

### 1. Containerizing the Full Stack with Docker Compose
- **Asked:** To analyze the Stage 12 guide and adapt all required containerization files to my "HotelFlow" project (`hotelflow` database, `/rezervari` routes), starting from my existing Stage 10/11 files (`docker-compose.yml`, `.env.example`, `.gitignore`, `database/schema.sql`, `tw.json`, `backend/package.json`, `server.js`, `app.js`, `db.js`, `frontend/package.json`, `api.js`, and `App.jsx`), with no code comments in the generated files.
- **Got:** Complete implementations for `backend/src/server.js` (adding the `asteaptaDb` startup retry loop), `backend/Dockerfile` (`node:22-alpine`, `npm ci --omit=dev`, running as non-root `node` user), `backend/.dockerignore`, `frontend/Dockerfile` (multi-stage build with `node:22-alpine` and `nginx:1.27-alpine`, passing `VITE_API_URL` as a build `ARG`), `frontend/nginx.conf` (`try_files $uri $uri/ /index.html` and immutable caching for `/assets/`), `frontend/.dockerignore`, full `docker-compose.yml` (`db`, `backend`, `frontend` with `depends_on: service_healthy`, `DB_HOST: db`, `CORS_ORIGIN` set to port `8080`, and port `3306` no longer exposed externally), and updated root `.env.example` (including `JWT_SECRET`, `JWT_EXPIRES_IN`, `FRONTEND_PORT`, and `BACKEND_PORT`).
- **Changed or rejected:** I requested clean files without inline comments, kept control over writing my own documentation files until after verifying the build, and manually checked `git ls-files` to confirm both `package-lock.json` files were committed and no real `.env` file was tracked.

### 2. Verifying the Docker Build, Persistence, README Updates, and Checklist Permalinks
- **Asked:** To review my PowerShell output from `git status`, `git ls-files`, `docker compose config --services`, `docker compose down -v`, and `docker compose up --build`, outline the remaining verification steps (including persistence across restarts), help integrate Stage 12 into my existing `README.md`, and identify the exact line numbers for GitHub permalinks in `docker-compose.yml` and `frontend/nginx.conf`.
- **Got:** Confirmation that all three services (`hotelflow-db`, `hotelflow-backend`, `hotelflow-frontend`) built and started properly and that nginx served `/rezervari/1` with `200`/`304` instead of `404`, instructions to test volume persistence (`docker compose down` followed by `docker compose up -d`), updated `README.md` sections (`How to run`, `AI usage`, `Status`, `Stage 12: Docker Compose`, and the Stage 12 checklist table) along with fixes for minor existing markdown issues, and exact line ranges (`#L...`) for the GitHub permalinks.

## What I Learned / What Did Not Work

I learned how Docker Compose links services on an internal network where service names act as hostnames (`DB_HOST: db` from the backend container to MariaDB), and why frontend API calls work differently: because React runs in the user's browser rather than inside the container, `VITE_API_URL` must point to `http://localhost:3001` (not `http://backend:3001`) and must be passed as a Docker build `ARG` since Vite bakes environment variables into the static JavaScript bundle during `npm run build`. I also understood the benefits of multi-stage Docker builds (using Node only to compile `/dist` and shipping a lightweight `nginx:1.27-alpine` runtime image), why `try_files $uri $uri/ /index.html` is required in `nginx.conf` so refreshing React Router detail routes like `/rezervari/1` does not return a `404`, why backend containers should run as the non-root `node` user and retry database connections on startup even with a `service_healthy` healthcheck, and how `${VAR:?message}` enforces required secrets in `docker-compose.yml`.

What did not work initially or required fixes: the first Docker Compose configuration from Stage 10 only ran MariaDB and exposed port `3306`, while the old root `.env` lacked `JWT_SECRET`, `FRONTEND_PORT`, and `BACKEND_PORT`; updating `.env.example`, copying it to `.env`, and resetting the stack with `docker compose down -v` before running `docker compose up --build` ensured a clean startup on the first try. Reviewing the previous files also surfaced duplicate placeholder `JWT_SECRET` / `JWT_EXPIRES_IN` lines in my local `backend/.env` and a few formatting glitches in `README.md` (unclosed code fences in `How to run` and a duplicated Stage 10 entry in `Status`), which I cleaned up before finalizing the Stage 12 commits.