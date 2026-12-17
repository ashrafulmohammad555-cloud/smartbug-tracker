# Smart Bug & Issue Tracker

A MERN full-stack application for tracking software bugs and issues, built for the **Frigga Cloud Software Development Internship assessment**.

- **Repository:** [ashrafulmohammad555-cloud/smartbug-tracker](https://github.com/ashrafulmohammad555-cloud/smartbug-tracker)
- **Live demo:** `[Add Vercel frontend URL]`

## Features

- Create, view, update, and delete bugs with a title, description, reproduction steps, severity, status, tags, and timestamps.
- Dashboard statistics for total, open, in-progress, resolved, and critical bugs.
- Search across bug titles, descriptions, and tags, with status and severity filters.
- REST API with centralized error handling in `backend/middleware/errorHandler.js`.
- Mongoose schema validation for required fields, title limits, and allowed status/severity values.
- Health check at `GET /api/health`.
- Environment-safe configuration: `.env` is ignored by Git; `backend/.env.example` is the setup template and contains placeholders only. Never commit real credentials.

## Technology

- React, Vite, JavaScript (ES6+), CSS, and Tailwind CSS v4
- Node.js, Express.js, and MongoDB Atlas with Mongoose
- Git and GitHub
- PowerShell for Windows development and verification
- Vercel for frontend hosting and Linux production builds
- Code0 for scoped development tasks and verification, with GitHub MCP for repository inspection

## Architecture

```text
smartbug-tracker/
|-- backend/
|   |-- config/db.js
|   |-- controllers/bugController.js
|   |-- middleware/errorHandler.js
|   |-- models/Bug.js
|   |-- routes/bugRoutes.js
|   |-- .env.example
|   |-- package.json
|   `-- server.js
|-- frontend/
|   |-- src/
|   |   |-- api/bugApi.js
|   |   |-- components/
|   |   |   |-- BugCard.jsx
|   |   |   |-- BugForm.jsx
|   |   |   |-- FilterBar.jsx
|   |   |   `-- StatsHeader.jsx
|   |   |-- App.jsx
|   |   |-- index.css
|   |   `-- main.jsx
|   |-- index.html
|   |-- package.json
|   `-- vite.config.js
`-- .gitignore
```

### Request and data flow

```text
React UI -> bugApi.js -> Express Router (/api/bugs)
         -> bugController.js -> Mongoose (Bug.js) -> MongoDB Atlas
```

## Setup

### Prerequisites

- Node.js 18 or later and npm
- A MongoDB Atlas cluster and a database user with access to the application database
- Git

### Clone the repository

```sh
git clone https://github.com/ashrafulmohammad555-cloud/smartbug-tracker.git
cd smartbug-tracker
```

### Configure and install the backend

In PowerShell:

```powershell
cd backend
npm install
Copy-Item .env.example .env
```

Set `MONGO_URI` in `backend/.env` to your own Atlas connection string and keep that file private. The example file is safe to commit because it contains placeholders only.

If Windows Node.js reports `querySrv ECONNREFUSED` while resolving an Atlas `mongodb+srv://` URI, use the standard non-SRV `mongodb://` connection string provided by Atlas. Do not put credentials in source code or share them in logs.

### Install the frontend

In a second terminal from the repository root:

```sh
cd frontend
npm install
```

## Run the application

Use two terminals from the repository root.

**Terminal 1 - backend**

```sh
cd backend
npm run dev
```

The API listens on port 5000. Check it at [http://localhost:5000/api/health](http://localhost:5000/api/health), which returns `{ "status": "ok" }` when the database connection is ready.

**Terminal 2 - frontend**

```sh
cd frontend
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). Vite proxies `/api` requests to the backend on port 5000.

### Windows production-build note

Windows Application Control / Smart App Control may block Rollup's `rollup.win32-x64-msvc.node` native binary during a local Vite build. Use a Linux build environment such as Vercel, or use a `@rollup/wasm-node` fallback that is version-compatible with the project's Rollup dependency. Do not bypass Windows security policy to load a blocked binary.

## Screenshots and demonstration

- **Dashboard:** <img width="1862" height="855" alt="Screenshot 2026-12-17 213650" src="https://github.com/user-attachments/assets/7ae2470a-b8b2-4eb1-a72b-13466c7fd549" />

- **Create Bug Form:** <img width="1898" height="770" alt="Screenshot 2026-12-17 213634" src="https://github.com/user-attachments/assets/6710bf5c-d9d3-46ff-98db-0f95569f5272" />

- **Filter & Update:** <img width="1657" height="642" alt="filter resolved" src="https://github.com/user-attachments/assets/49b8b7fb-91b0-4406-a487-f3450cfa59cb" />


The live MongoDB Atlas CRUD smoke test passed, and its temporary test record was deleted:

| Request | Expected result | Outcome |
|---|---:|---|
| `GET /api/health` | 200 | Passed |
| `POST /api/bugs` | 201 | Passed |
| `GET /api/bugs?search=Code0` | 200, bug and stats returned | Passed |
| `PATCH /api/bugs/:id` | 200, status updated to Resolved | Passed |
| `DELETE /api/bugs/:id` | 200 | Passed; temporary record removed |

## AI development experience: Code0

I guided Code0 with scoped tasks and independently checked each important result. I caught the `.code0\\scratch` versus repository-root path mismatch before relying on verification output, and kept real MongoDB credentials out of Git and prompts. When Windows Application Control blocked Rollup's native binary, I investigated the WebAssembly alternative and documented Linux/Vercel builds as the safe production-build route; a local WASM fallback must match the installed Rollup version. When Node.js c-ares returned `querySrv ECONNREFUSED` for the SRV connection, I switched to the standard non-SRV Atlas connection string and verified the live CRUD flow.

### Five tasks completed with Code0

1. Planned the MERN architecture and scaffolded the modular backend and frontend.
2. Checked backend syntax and verified `.gitignore` and environment-file handling.
3. Inspected the GitHub repository and commit history with GitHub MCP.
4. Set up and reviewed `.env` / `.env.example` while keeping credentials private.
5. Ran a live MongoDB Atlas CRUD smoke test; all five endpoints passed and the temporary test record was removed.
