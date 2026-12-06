# Stage 10: AI Log

## Tools
- Google Gemini

## Conversations

https://share.gemini.google/4GzAmvkqcjOF

## Key Requests

### 1. Migrating to MariaDB in Docker and Implementing Full CRUD
- **Asked:** To analyze the Stage 10 requirements and adapt them to my "HotelFlow" project (`rezervari` and a second table `pachete`), including Docker Compose configuration, SQL schema, `mysql2` connection pooling, parameterized queries with `LEFT JOIN`, and reusable form editing on the detail page.
- **Got:** Complete code for `docker-compose.yml`, `.env.example`, `database/schema.sql`, `backend/.env.example`, `backend/src/db.js`, `backend/src/routes/pachete.js`, updated `server.js`, `app.js`, `validation.js`, and `routes/rezervari.js`, plus the frontend updates (`api.js`, `RezervareForm`, `RezervareCard`, `RezervariPage`, `RezervareDetaliuPage`, CSS Modules, and `tw.json`).
- **Changed or rejected:** I kept `frontend/.env.example` untouched with `VITE_API_URL` and created separate `.env.example` files in the project root and `backend/`. I also adapted the second table to `pachete` (`Mic dejun`, `Demipensiune`, `All Inclusive`) with `pachet_id` to fit the hotel reservation domain.

### 2. Debugging Docker, Database Authentication, and Git Tracking
- **Asked:** Help moving `docker-compose.yml` out of `frontend/`, resolving `Access denied` errors when connecting to MariaDB and testing with `curl`, verifying why a SQL injection test entry appeared in the UI, and checking `git status` and checklist permalinks before pushing.
- **Got:** Instructions to move `docker-compose.yml` to the repository root, wait for the container to reach `healthy` status and use `DB_PASSWORD` from `.env`, save the updated `backend/src/server.js` (with `import "dotenv/config"` and `SELECT 1`) so the backend loads `backend/.env`, add a root `.gitignore` to exclude `.env` from Git, and verify the exact line ranges for the Stage 10 checklist permalinks and `README.md`.

## What I Learned / What Did Not Work

I learned how to run MariaDB in Docker Compose with a persistent volume (`db_data`) and automatic initialization via `database/schema.sql`, as well as how `docker compose down -v` resets the database to its initial test data. On the backend, I understood how to use a `mysql2/promise` connection pool with credentials stored in `.env`, why parameterized queries (`?`) prevent SQL injection, how `LEFT JOIN` brings in the package name even for reservations without a package, how MariaDB returns `BOOLEAN` values as `0`/`1`, and how to map foreign key errors (`ER_NO_REFERENCED_ROW_2`) to HTTP `400`. On the frontend, I learned how to reuse `RezervareForm` for both adding and editing reservations.

What did not work initially: I accidentally created `docker-compose.yml` inside `frontend/` instead of the repository root, which I fixed by moving it to the root folder. My first `curl` `POST` tests returned `500` with `Access denied for user 'hotelflow' (using password: NO)` because the backend was still running without the updated `server.js` loading `dotenv/config`; restarting from `backend/` after saving `server.js` fixed it and confirmed `Conectat la MariaDB`. Finally, `git status` initially listed `.env` as an untracked file because `.gitignore` was only inside `frontend/`, so I added a root `.gitignore` before committing.