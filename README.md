# HotelFlow
A web application to manage hotel reservations and room statuses. 
It helps receptionists track guest check-ins, room types, and floor allocations.

## Data model
| Field | Type | Notes |
| ----------- | ------------ | ------------------------------------ |
| Guest & Room| text | required, max 100 chars |
| Checked-in | boolean | toggled from the list, default false |
| Room Type | fixed values | Single, Double, Suite |
| Packages | relation | Mic dejun, Demipensiune, All Inclusive |
| user | relation | the owner of the item (from week 11) |

Sample data used across all stages:
1. Alice Smith - Room 101, pending, Single
2. Bob Johnson - Room 205, checked-in, Double
3. Charlie Brown - Room 301, pending, Suite

## How to run

### With Docker Compose (recommended)
1. Copy the example environment file and start all services from the root folder:
   ```bash
   cp .env.example .env
   docker compose up --build
   Open the application in your browser:

   App: http://localhost:8080

   API: http://localhost:3001

   Demo accounts: ana@hotelflow.local / bogdan@hotelflow.local, password parola123

### Local development (optional)

1. Configure environment variables and start MariaDB in Docker (root folder):
   ```bash
   cp .env.example .env
   cp backend/.env.example backend/.env
   docker compose up -d

2. Start the Express backend (terminal 1, port 3001):
   ```bash
   cd backend
   npm install
   npm run dev

3. Start the Vite frontend (terminal 2, port 5173):
    cd frontend
    npm install
    npm run dev

4. Open the local URL displayed by Vite in your browser (http://localhost:5173).

## AI usage
| Tool | Used for |
| -------------- | ----------------------------------------- |
| Gemini | Stage 1: Brainstorming data model, generating README and HTML/CSS structures. |
| Gemini | Stage 2: Generating the JavaScript array, pure functions (map, filter, reduce), and console tests. |.
| Gemini | Stage 3: Generating React component, adapting CSS for Vite, fixing PowerShell execution policies, and Vite setup. |
| Gemini | Stage 4: Splitting the UI into React components, passing props, and conditional rendering based on state. |
| Gemini | Stage 5: Implementing local component state with useState, immutable state updates using map and filter, event handling through props, controlled checkboxes, derived counters, and light/dark theme switching. |
| Gemini | Stage 6: Setting up json-server and db.json, implementing API requests with fetch and async/await, loading data with useEffect, handling loading and error states, checking HTTP responses, and configuring the API URL through environment variables. |
| ChatGPT | Stage 7: Implementing a controlled reservation form, input validation, CRUD operations through a shared API request function, server-side persistence, and automated testing attributes. |
| ChatGPT | Stage 8: Implementing React Router navigation, a shared layout, reservation detail pages, error handling for missing reservations, CSS Modules, and component styling. |
| Details per stage: see the ai-log/ folder. | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/tree/main/ai-log |
| Gemini | Stage 9: Building a custom Node.js and Express backend with REST routes (/rezervari), server-side whitelist validation, HTTP status codes, CORS configuration, centralized error handling, and removing json-server. |
| Gemini | Stage 10: Setting up MariaDB in Docker Compose, designing the 3-table schema (`users`, `pachete`, `rezervari`) with foreign keys, connecting Express via `mysql2` pool and `.env`, writing parameterized queries with `LEFT JOIN`, and implementing reusable form editing on the detail page. |
| Gemini | Stage 11: Implementing JWT authentication (`bcryptjs`, `jsonwebtoken`), `/auth/register`, `/auth/login`, and `/auth/me` routes, `requireAuth` middleware, enforcing data ownership with `req.user.id`, and building React `AuthContext`, `ProtectedRoute`, `LoginPage`, and `RegisterPage`. |
| Gemini | Stage 12: Containerizing the full stack with Docker Compose (`db`, `backend`, `frontend`), writing Dockerfiles (multi-stage Node + nginx build for frontend, non-root Node image for backend), configuring nginx `try_files` for React Router, adding database retry logic in `server.js`, and updating `.env.example`. |
| Details per stage: see the ai-log/ folder. | [https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/tree/main/ai-log](https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/tree/main/ai-log) |

## Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [x] Stage 5: local state and events
- [x] Stage 6: data from a mock API
- [x] Stage 7: form and validation
- [x] Stage 8: routing and component styling
- [x] Stage 9: custom backend with Express
- [x] Stage 10: MariaDB and full CRUD
- [x] Stage 11: authentication with JWT
- [x] Stage 12: Docker Compose

## Stage 3: Vite and React project
The app now lives in frontend/, built with Vite. The data from stage 2 moved into the main component; the list is still printed raw.

## Stage 4: components
The list is rendered from the data, through two components:
- `RezervareList` receives the whole array and renders one card per item.
- `RezervareCard` receives a single item through props and displays it.

## Stage 5: components
The application uses React state to manage reservation interactions, including updating check-in status, deleting reservations, and calculating derived values. Event handlers are passed through props, and users can switch between light and dark themes.

## Stage 6: data from a mock API
The reservation data is served by json-server from db.json. The application fetches reservations using useEffect and a centralized API module (api.js). It displays loading and error states while handling API responses and server availability.

## Stage 7: form and validation

The application now supports full CRUD operations through a controlled reservation form and a mock REST API.

The form validates user input before submission, prevents duplicate submissions, and displays errors without using browser alerts. Reservations are added to the list only after the server confirms successful creation.

Updating the check-in status and deleting reservations are also handled through API requests. All changes persist after refreshing the page.

The project includes a shared request function in `api.js`, a `tw.json` configuration file, and `data-testid` attributes for automated testing.

## Stage 8: routing and component styling

The application now uses React Router to support multiple pages without reloading the entire document.

The available routes include:
- `/` – the reservation list and creation form.
- `/rezervari/:id` – the details of an individual reservation.
- `/despre` – information about the HotelFlow application.
- `*` – a custom 404 page for unknown routes.

A shared layout contains the header, navigation, theme toggle, and footer. Reservation details are fetched individually from the API using the ID from the URL.

Component-specific styles have been moved into CSS Modules, while `index.css` contains global variables and shared styles.

The existing CRUD functionality and automated testing attributes from Stage 7 have been preserved.

## Stage 9: custom backend with Express

`json-server` has been completely removed from the project. The API is now a custom Node.js and Express 5 server located in `backend/`, exposing full REST routes under `/rezervari` (`GET`, `POST`, `PATCH`, `DELETE`), server-side input validation with a field whitelist, proper HTTP status codes (`200`, `201`, `204`, `400`, `404`, `500`), CORS support for `http://localhost:5173`, and centralized error handling.

Data is currently stored in memory and resets when the server restarts (it will be migrated to MariaDB in Stage 10). On the frontend, `api.js` was updated to read and display `{ error: "..." }` messages returned by the server.

### Testing the API with `curl`
```bash
curl -s -w ' -> %{http_code}\n' http://localhost:3001/rezervari
curl -s -w ' -> %{http_code}\n' -X POST http://localhost:3001/rezervari -H "Content-Type: application/json" -d '{"titlu":"Din curl","tip":"suite"}'
curl -s -w ' -> %{http_code}\n' -X POST http://localhost:3001/rezervari -H "Content-Type: application/json" -d '{"titlu":""}'
curl -s -w ' -> %{http_code}\n' -X PATCH http://localhost:3001/rezervari/4 -H "Content-Type: application/json" -d '{"efectuat":true}'
curl -s -w ' -> %{http_code}\n' http://localhost:3001/rezervari/999
curl -s -w ' -> %{http_code}\n' -X DELETE http://localhost:3001/rezervari/4
```

## Stage 10: MariaDB and full CRUD

MariaDB runs in Docker (`mariadb:11.4`) with a persistent volume (`db_data`) and automatic initialization from `database/schema.sql`. Data lives in three tables (`users`, `pachete`, `rezervari`) with primary keys, foreign keys (`ON DELETE CASCADE` and `ON DELETE SET NULL`), `ENUM`, and `BOOLEAN` columns.

The Express backend connects through a `mysql2` connection pool using credentials stored in `.env`, uses parameterized queries (`?`) everywhere to prevent SQL injection, and joins `rezervari` with `pachete` via `LEFT JOIN` to return the package name with every reservation. Foreign key errors (`ER_NO_REFERENCED_ROW_2`) are handled as HTTP `400`.

On the frontend, `RezervareForm` is reused for both creating and editing reservations (with a package `<select>` and a check-in status checkbox shown only in edit mode), and `RezervareDetaliuPage` now supports editing and deleting reservations.

```bash
cp .env.example .env
cp backend/.env.example backend/.env
docker compose up -d
```

## Stage 11: authentication

Register and login with hashed passwords (`bcryptjs`, cost 10) and JWT (`jsonwebtoken`). The server refuses to start if `JWT_SECRET` is missing or shorter than 32 characters.

All `/rezervari` routes are protected by the `requireAuth` middleware, which verifies the `Authorization: Bearer <token>` header and attaches `req.user`. Every reservation belongs to a user, and `user_id` always comes from `req.user.id` (never from `req.body` or query params). Accessing or modifying another user's reservation returns `404`, and invalid login credentials return `401` with a generic message.

On the frontend, `AuthContext` manages the current user and validates the saved token on startup via `/auth/me`, `ProtectedRoute` redirects unauthenticated visitors to `/login` while preserving the requested URL, and `api.js` automatically attaches the token and logs the user out on `401` responses.

Demo accounts: `ana@hotelflow.local` and `bogdan@hotelflow.local`, password `parola123`.

## Stage 12: Docker Compose

The whole app runs with one command: nginx serves the built frontend, Node runs the API, and MariaDB keeps the data in a persistent volume (`db_data`).

```bash
cp .env.example .env
docker compose up --build
```

App: http://localhost:8080 | API: http://localhost:3001

**Key details:**

- Backend runs as the non-root node user in node:22-alpine, waits for the healthy db service (db:3306 on the internal Compose network), and retries the MariaDB connection on startup.

- Frontend uses a multi-stage build (node:22-alpine for vite build with VITE_API_URL passed as a build ARG, then nginx:1.27-alpine serving /dist with try_files $uri $uri/ /index.html for React Router).

- MariaDB is only accessible on the internal Compose network (port 3306 is not published to the host).

- Required secrets (DB_ROOT_PASSWORD, DB_PASSWORD, JWT_SECRET) are validated by Docker Compose via ${VAR:?message}.



## Checklist
| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S1-R1 | README: description, fields, sample data, how to run | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/35b6764700aad60f01c14f71879c8aeda4a84881/README.md#L1-L43 | read |
| S1-R2 | AI usage section | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/35b6764700aad60f01c14f71879c8aeda4a84881/README.md#L1-L43 | read |
| S1-R3 | AI log for stage 1 | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/35b6764700aad60f01c14f71879c8aeda4a84881/ai-log/etapa-01.md#L1-L17 | read |
| S1-R4 | header, form (text + select), 3 cards with own data | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/35b6764700aad60f01c14f71879c8aeda4a84881/index.html#L10-L57 | open the page |
| S1-R5 | finished card looks different | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/35b6764700aad60f01c14f71879c8aeda4a84881/style.css#L129-L135 | look at the card |
| S1-R6 | 2 columns on desktop, 1 under 700px | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/35b6764700aad60f01c14f71879c8aeda4a84881/style.css#L145-L150 | resize < 700px |
| S1-R7 | visible focus, readable dark theme | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/35b6764700aad60f01c14f71879c8aeda4a84881/style.css#L140-L161 | Tab; dark mode |
| S1-R8 | commit “Stage 1” pushed | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/commits/main/ | commit history |
| S2-R1 | JS file linked, logs on page load | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/c086b4ee0d1632bb904315c6ad581968bc4442cb/rezervari.js#L1-L58 | open page, F12 |
| S2-R2 | 3+ items with id, name, state, tag | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/c086b4ee0d1632bb904315c6ad581968bc4442cb/rezervari.js#L1-L5 | read |
| S2-R3 | list, count, search, add, toggle, delete | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/c086b4ee0d1632bb904315c6ad581968bc4442cb/rezervari.js#L1-L76 | console output |
| S2-R4 | add rejects empty name and invalid tag | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/c086b4ee0d1632bb904315c6ad581968bc4442cb/rezervari.js#74-L76 | last 2 console lines |
| S2-R5 | original array unchanged after add | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/c086b4ee0d1632bb904315c6ad581968bc4442cb/rezervari.js#L1-L76 | console line |
| S2-R6 | README Stage 2 section + AI log | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e12c91a1e70ac4ae9c61eceeec150ac69e90b013/README.md | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e12c91a1e70ac4ae9c61eceeec150ac69e90b013/ai-log/etapa-02.md | read |
| S2-R7 | commit "Stage 2" pushed | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/commits/main/ | commit history |
| S3-R1 | npm run dev starts without errors | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/893e7d0d3e6377aa2133267053de506418bc2214/frontend/package.json#L1-L27 | npm install, npm run dev |
| S3-R2 | app name and counter computed from data | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/893e7d0d3e6377aa2133267053de506418bc2214/frontend/src/App.jsx#L15-L19 | edit data, save |
| S3-R3 | data from README, not from the example | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/893e7d0d3e6377aa2133267053de506418bc2214/frontend/src/App.jsx#L3-L7 | compare with README |
| S3-R4 | stage 1 styles reused | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/893e7d0d3e6377aa2133267053de506418bc2214/frontend/src/App.css#L1-L91 | look at the page |
| S3-R5 | node_modules ignored, build passes | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/893e7d0d3e6377aa2133267053de506418bc2214/frontend/.gitignore#L1-L24 | npm run build |
| S3-R6 | README Stage 3 section + AI log | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e12c91a1e70ac4ae9c61eceeec150ac69e90b013/README.md | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e12c91a1e70ac4ae9c61eceeec150ac69e90b013/ai-log/etapa-03.md | read |
| S3-R7 | commit "Stage 3" pushed | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/commits/main/ | commit history |
| S4-R1 | 2+ components in src/components/ | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/tree/main/frontend/src/components | open folder |
| S4-R2 | card receives data through props | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/893e7d0d3e6377aa2133267053de506418bc2214/frontend/src/components/RezervareCard.jsx#L3 | read |
| S4-R3 | map + key={id}, no console warnings | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/893e7d0d3e6377aa2133267053de506418bc2214/frontend/src/components/RezervareList.jsx#L10-L12 | F12,Console |
| S4-R4 | message for empty list | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/893e7d0d3e6377aa2133267053de506418bc2214/frontend/src/components/RezervareList.jsx#L4-L6| set array to [] |
| S4-R5 | state changes the card look | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/893e7d0d3e6377aa2133267053de506418bc2214/frontend/src/components/RezervareCard.jsx#L5 | toggle a done flag |
| S4-R6 | README Stage 4 section + AI log | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/main/README.md | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e12c91a1e70ac4ae9c61eceeec150ac69e90b013/ai-log/etapa-04.md | read |
| S4-R7 | commit "Stage 4" pushed | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/commits/main/ | commit history |
| S5-R1 | list kept in useState, in App | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e12c91a1e70ac4ae9c61eceeec150ac69e90b013/frontend/src/App.jsx#L1-L65 | read |
| S5-R2 | toggling changes state and card look | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e12c91a1e70ac4ae9c61eceeec150ac69e90b013/frontend/src/App.jsx#L19-L23 | click a checkbox |
| S5-R3 | delete removes the item | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/79b48f2597010ca27e06bd57b26a473e8833364c/frontend/src/App.jsx#L25-L27 | click Delete |
| S5-R4 | header counter derived, not in state | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e12c91a1e70ac4ae9c61eceeec150ac69e90b013/frontend/src/App.jsx#L35 | toggle, watch header |
| S5-R5 | immutable updates (no push, splice, assignment) | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e12c91a1e70ac4ae9c61eceeec150ac69e90b013/frontend/src/App.jsx#L19-L28 | read |
| S5-R6 | light/dark toggle: state + data-theme on html | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e12c91a1e70ac4ae9c61eceeec150ac69e90b013/frontend/src/App.jsx#L29-L33 | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e12c91a1e70ac4ae9c61eceeec150ac69e90b013/frontend/src/App.css#L33-L156 | click the button, both system themes |
| S5-R7 | no console warnings; README + AI log | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e12c91a1e70ac4ae9c61eceeec150ac69e90b013/README.md | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e12c91a1e70ac4ae9c61eceeec150ac69e90b013/ai-log/etapa-05.md | F12, Console |
| S5-R8 | commit "Stage 5" pushed | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/commit/e12c91a1e70ac4ae9c61eceeec150ac69e90b013 | commit history |
| S6-R1 | npm run api starts, route shows JSON | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/a4aaf48901aa29942d849bb0de0a4ebd8210659b/frontend/package.json#L11, https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/a4aaf48901aa29942d849bb0de0a4ebd8210659b/frontend/db.json#L1-L9 | open localhost:3001/rezervari |
| S6-R2 | data no longer in React code | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/a4aaf48901aa29942d849bb0de0a4ebd8210659b/frontend/src/App.jsx#L11 | read |
| S6-R3 | loading message while waiting |https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/a4aaf48901aa29942d849bb0de0a4ebd8210659b/frontend/src/App.jsx#L71 | --delay 4000 |
| S6-R4 | error message when API is down | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/a4aaf48901aa29942d849bb0de0a4ebd8210659b/frontend/src/App.jsx#L72-L76 | stop npm run api, refresh |
| S6-R5 | fetch only in api.js, URL from env | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/a4aaf48901aa29942d849bb0de0a4ebd8210659b/frontend/src/api.js#L1-L9, https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/a4aaf48901aa29942d849bb0de0a4ebd8210659b/frontend/.env.example#L1 | search for fetch |
| S6-R6 | README Stage 6 section + AI log | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/a4aaf48901aa29942d849bb0de0a4ebd8210659b/README.md, https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/a4aaf48901aa29942d849bb0de0a4ebd8210659b/ai-log/etapa-06.md | read |
| S6-R7 | commit "Stage 6" pushed | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/commit/a4aaf48901aa29942d849bb0de0a4ebd8210659b| commit history |
| S7-R1 | Controlled form: value and onChange on every field | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e68dd86a375821e7924828ad116d3a78c91f1056/frontend/src/components/RezervareForm.jsx#L58-L75 | Read |
| S7-R2 | Empty title shows an error; no request is sent | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e68dd86a375821e7924828ad116d3a78c91f1056/frontend/src/components/RezervareForm.jsx#L13-L36 | Submit empty, watch Network |
| S7-R3 | Added reservation appears in the list and survives refresh | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e68dd86a375821e7924828ad116d3a78c91f1056/frontend/src/pages/RezervariPage.jsx#L17-L35 | Add, refresh |
| S7-R4 | Toggle and delete survive refresh | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e68dd86a375821e7924828ad116d3a78c91f1056/frontend/src/pages/RezervariPage.jsx#L40-L78 , https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e68dd86a375821e7924828ad116d3a78c91f1056/frontend/src/api.js#L28-L52 | Toggle/delete, refresh |
| S7-R5 | Button disabled while sending; form cleared only on success | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e68dd86a375821e7924828ad116d3a78c91f1056/frontend/src/components/RezervareForm.jsx#L27-L91 | Delayed API; stop API and submit |
| S7-R6 | tw.json and required data-testid attributes | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e68dd86a375821e7924828ad116d3a78c91f1056/frontend/tw.json , https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e68dd86a375821e7924828ad116d3a78c91f1056/frontend/src/components/RezervareCard.jsx#L6-L47 , https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e68dd86a375821e7924828ad116d3a78c91f1056/frontend/src/components/RezervareForm.jsx#L58-L97 , https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e68dd86a375821e7924828ad116d3a78c91f1056/frontend/src/pages/RezervariPage.jsx#L78-L89 | Console queries |
| S7-R7 | README Stage 7 section and AI log | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e68dd86a375821e7924828ad116d3a78c91f1056/README.md , https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e68dd86a375821e7924828ad116d3a78c91f1056/ai-log/etapa-07.md | Read |
| S7-R8 | Stage 7 commit pushed | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/commit/e68dd86a375821e7924828ad116d3a78c91f1056 | Commit history |
| S8-R1 | Header navigation changes page without reload | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e68dd86a375821e7924828ad116d3a78c91f1056/frontend/src/components/Layout.jsx#L2-L57 | Click links, watch Network |
| S8-R2 | Clicking a reservation opens its detail page | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e68dd86a375821e7924828ad116d3a78c91f1056/frontend/src/components/RezervareCard.jsx#L21-L30 | Click a reservation title |
| S8-R3 | Refresh on detail URL works; missing ID shows an error | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e68dd86a375821e7924828ad116d3a78c91f1056/frontend/src/pages/RezervareDetaliuPage.jsx#L6-L47 | Refresh /rezervari/1, open /rezervari/999 |
| S8-R4 | Unknown URL shows the application 404 page | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e68dd86a375821e7924828ad116d3a78c91f1056/frontend/src/App.jsx#L1-L24 | Open /ceva |
| S8-R5 | Components use CSS Modules; index.css contains shared styles | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e68dd86a375821e7924828ad116d3a78c91f1056/frontend/src/index.css#L3-L146, https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e68dd86a375821e7924828ad116d3a78c91f1056/frontend/src/components/RezervareCard.module.css#L1-L57, https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e68dd86a375821e7924828ad116d3a78c91f1056/frontend/src/pages/RezervariPage.module.css#L1-L20 | Inspect source files |
| S8-R6 | Required data-testid attributes and detail route /<resource>/:id | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e68dd86a375821e7924828ad116d3a78c91f1056/frontend/src/App.jsx#L9-L24, https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e68dd86a375821e7924828ad116d3a78c91f1056/frontend/src/components/Layout.jsx#L45-L57, https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e68dd86a375821e7924828ad116d3a78c91f1056/frontend/src/pages/RezervareDetaliuPage.jsx#L40-L68 | Console queries |
| S8-R7 | README Stage 8 section and AI log | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e68dd86a375821e7924828ad116d3a78c91f1056/README.md, https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/e68dd86a375821e7924828ad116d3a78c91f1056/ai-log/etapa-08.md | Read |
| S8-R8 | Stage 8 commit pushed | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/commit/e68dd86a375821e7924828ad116d3a78c91f1056 | Commit history |
| S9-R1 | `npm run dev` in `backend/` starts the API on 3001 | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/d3298a1c5bc1157865cca3631090b1a3476fe5df/backend/package.json#L6-L15, https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/d3298a1c5bc1157865cca3631090b1a3476fe5df/backend/src/server.js#L1-L7 | Run it, open `/health` |
| S9-R2 | All five routes answer with the right codes | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/d3298a1c5bc1157865cca3631090b1a3476fe5df/backend/src/routes/rezervari.js#L27-L74 | `curl` commands from README |
| S9-R3 | Invalid data returns 400 with a clear message | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/d3298a1c5bc1157865cca3631090b1a3476fe5df/backend/src/validation.js#L4-L43 | `POST` with empty `titlu` |
| S9-R4 | React app works with `json-server` removed | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/d3298a1c5bc1157865cca3631090b1a3476fe5df/frontend/package.json#L6-L11, https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/d3298a1c5bc1157865cca3631090b1a3476fe5df/frontend/src/api.js#L12-L15 | Stop everything except backend |
| S9-R5 | No CORS errors in the browser console | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/d3298a1c5bc1157865cca3631090b1a3476fe5df/backend/src/app.js#L7 | Open browser console |
| S9-R6 | README Stage 9 section + AI log | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/d3298a1c5bc1157865cca3631090b1a3476fe5df/README.md, https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/d3298a1c5bc1157865cca3631090b1a3476fe5df/ai-log/etapa-09.md | Read |
| S9-R7 | Commit "Stage 9" pushed | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/commit/d3298a1c5bc1157865cca3631090b1a3476fe5df | Commit history |
| S10-R1 | three tables with primary and foreign keys | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/2e02a8641697c5f3b745ec02400b5cfccb118191/database/schema.sql#L16-L42 | read |
| S10-R2 | data survives server and container restart | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/dcfdca8f143acff139bbfef1ae3c5b66c12e7521/docker-compose.yml#L1-L24 | restart, refresh |
| S10-R3 | list shows the category name via JOIN | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/5024945fbe291b848ca5dd20286aec67272a34ce/backend/src/routes/rezervari.js#L9-L14 | open the list |
| S10-R4 | add, edit, toggle, delete from the UI | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/5024945fbe291b848ca5dd20286aec67272a34ce/frontend/src/pages/RezervareDetaliuPage.jsx#L46-L62 | try each |
| S10-R5 | no SQL built from client values | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/5024945fbe291b848ca5dd20286aec67272a34ce/backend/src/routes/rezervari.js#L1-L106 | search for `${` in queries |
| S10-R6 | `.env` not on GitHub, app user is not root | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/5024945fbe291b848ca5dd20286aec67272a34ce/.gitignore#L1-L2, https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/5024945fbe291b848ca5dd20286aec67272a34ce/backend/.env.example#L5 | repo file list |
| S10-R7 | `compose up` starts the DB, `down -v` resets it | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/5024945fbe291b848ca5dd20286aec67272a34ce/docker-compose.yml#L1-L24` | run both |
| S10-R8 | README Stage 10 section + AI log | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/5024945fbe291b848ca5dd20286aec67272a34ce/README.md#stage-10-mariadb-and-full-crud, https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/dcbdb3afa58629d0637effb77b92781952d32dca/ai-log/etapa-10.md | read |
| S10-R9 | commit "Stage 10" pushed | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/commit/2b106a4fc4dd3740e343d676bdd627e664948c31 | commit history |
| S11-R1 | register creates an account; password stored only as a bcrypt hash | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/4525e2d9787e9cb599474f01bccf24e4427b788e/backend/src/routes/auth.js#L25-L53 | `SELECT parola_hash FROM users` |
| S11-R2 | wrong login returns 401 with a message that does not say what was wrong | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/4525e2d9787e9cb599474f01bccf24e4427b788e/backend/src/routes/auth.js#L55-L71 | wrong password, unknown email |
| S11-R3 | protected route returns 401 without token | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/4525e2d9787e9cb599474f01bccf24e4427b788e/backend/src/app.js#L19 , https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/4525e2d9787e9cb599474f01bccf24e4427b788e/backend/src/middleware/auth.js#L1-L18 | `curl` without header |
| S11-R4 | two users see different lists | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/4525e2d9787e9cb599474f01bccf24e4427b788e/backend/src/routes/rezervari.js#L42-L48 | log in as Ana, then Bogdan |
| S11-R5 | another user's item gives 404 on read, update and delete | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/4525e2d9787e9cb599474f01bccf24e4427b788e/backend/src/routes/rezervari.js#L18-L40 | `curl` with Ana's token on Bogdan's id |
| S11-R6 | `user_id` comes only from `req.user.id` | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/4525e2d9787e9cb599474f01bccf24e4427b788e/backend/src/routes/rezervari.js#L1-L104 | search for `DEMO_USER_ID`, `req.body.user_id` |
| S11-R7 | refresh keeps the session, logout closes it | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/4525e2d9787e9cb599474f01bccf24e4427b788e/frontend/src/auth/AuthContext.jsx#L10-L25 | refresh, then Iesire |
| S11-R8 | README Stage 11 section + AI log | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/4525e2d9787e9cb599474f01bccf24e4427b788e/README.md#stage-11-authentication , https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/4525e2d9787e9cb599474f01bccf24e4427b788e/ai-log/etapa-11.md#stage-11-ai-log | read |
| S11-R9 | commit "Stage 11" pushed | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/commit/443e7279a0063b9771d4f7902aa105ee61f78fdd | commit history |
| S12-R1 | on a clean clone, compose up --build starts all three services | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/22e32ee5c6e416c6b54df56cb533047cb95193d0/docker-compose.yml , https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/22e32ee5c6e416c6b54df56cb533047cb95193d0/frontend/Dockerfile , https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/22e32ee5c6e416c6b54df56cb533047cb95193d0/backend/Dockerfile | clone, cp .env.example .env, docker compose up --build |
| S12-R2 | app opens on 8080 and login works | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/22e32ee5c6e416c6b54df56cb533047cb95193d0/docker-compose.yml#L27-L52 | open http://localhost:8080 |
| S12-R3 | refresh on a detail page is not a 404 | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/22e32ee5c6e416c6b54df56cb533047cb95193d0/frontend/nginx.conf#L7-L10 | refresh /rezervari/1 |
| S12-R4 | data survives compose down + up | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/22e32ee5c6e416c6b54df56cb533047cb95193d0/docker-compose.yml#L11-L54 | docker compose down, up -d, check |
| S12-R5 | .env.example in the repo, .env not | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/22e32ee5c6e416c6b54df56cb533047cb95193d0/.env.example , https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/22e32ee5c6e416c6b54df56cb533047cb95193d0/.gitignore | repo file list |
| S12-R6 | package-lock.json committed for both projects | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/22e32ee5c6e416c6b54df56cb533047cb95193d0/backend/package-lock.json , https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/22e32ee5c6e416c6b54df56cb533047cb95193d0/frontend/package-lock.json | repo file list |
| S12-R7 | README Stage 12 section + AI log | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/638805f65437f67dcbee4f0b5b1957e465695e5e/ai-log/etapa-12.md , https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/blob/638805f65437f67dcbee4f0b5b1957e465695e5e/ai-log/etapa-12.md | read |
| S12-R8 | commit "Stage 12" pushed | https://github.com/JARA-DUZ-IT/Sistem-de-Gestiune-a-unui-Hotel/commit/b0931f5ef2bb9fedfc398f77b609323912bb56ef | commit history |