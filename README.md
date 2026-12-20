# OpsPulse

OpsPulse is a lightweight incident tracker for recording service issues, reviewing their severity and status, and keeping a small operations queue organized. The frontend is a responsive React dashboard; the API is an Express service backed by MongoDB.

## Features

- Create incidents with a service name, severity, status, and description.
- View incidents newest first and filter by status or severity.
- Update incident status and delete incidents from the dashboard.
- See a summary of total, open, and critical incidents in the current result set.
- Use the JSON API directly or through the frontend.

## Technologies used

- **Frontend:** React, JavaScript, Vite, CSS, and Axios.
- **Backend:** Node.js and Express.
- **Database and ODM:** MongoDB and Mongoose.
- **Supporting tools:** Nodemon for backend development, Oxlint for frontend linting, and dotenv for backend configuration.

## Screenshots and demonstration

<table>
  <tr>
    <td align="center" width="50%">
      <strong>Dashboard overview</strong><br><br>
      <img src="./screenshots/opuspulse.png" alt="OpsPulse dashboard overview" width="420">
    </td>
    <td align="center" width="50%">
      <strong>Logging an incident</strong><br><br>
      <img src="./screenshots/log_incident.png" alt="Incident logging form and incident list" width="420">
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <strong>Filtering incidents</strong><br><br>
      <img src="./screenshots/filtered.png" alt="Incident list filtered by severity" width="420">
    </td>
    <td align="center" width="50%">
      <strong>After deleting an incident</strong><br><br>
      <img src="./screenshots/after_delete.png" alt="Dashboard after deleting an incident" width="420">
    </td>
  </tr>
</table>

Short demo flow:

1. Open the dashboard and review the incident summary and recent incidents.
2. Log an incident with a service name, severity, status, and description.
3. Filter the list, change an incident's status, or delete an incident.

## Requirements

- Node.js `^20.19.0` or `>=22.12.0` (Vite 8 requirement).
- npm.
- MongoDB, either running locally or available through a MongoDB connection URI.

There is no root-level npm workspace. Install and run the backend and frontend from their respective directories.

## Setup and run

### 1. Start MongoDB

Start a local MongoDB service, or have a connection URI for a MongoDB deployment. By default, the backend connects to:

```text
mongodb://127.0.0.1:27017/opspulse
```

### 2. Run the backend

In a terminal:

```sh
cd backend
npm install
npm run dev
```

The development command starts the API with Nodemon at `http://localhost:5000`. For a normal Node start, use `npm start`.

The backend reads configuration from `backend/.env` when present. Defaults are used when these variables are not set:

| Variable | Default | Description |
| --- | --- | --- |
| `PORT` | `5000` | Port used by the API server. |
| `MONGO_URI` | `mongodb://127.0.0.1:27017/opspulse` | MongoDB connection URI. |

For example, create `backend/.env` and set `PORT` and `MONGO_URI` there if you need to use a different port or database.

### 3. Run the frontend

In a second terminal:

```sh
cd frontend
npm install
npm run dev
```

Open the Vite URL printed in the terminal (normally `http://localhost:5173`). The frontend calls `http://localhost:5000/api` by default.

To point it at another API, create `frontend/.env.local`:

```dotenv
VITE_API_URL=http://localhost:5000/api
```

`VITE_API_URL` is the API base URL and should include `/api`. Restart the Vite server after changing frontend environment variables.

## Useful commands

Run these from the appropriate directory:

| Directory | Command | Purpose |
| --- | --- | --- |
| `backend` | `npm run dev` | Start the API with Nodemon. |
| `backend` | `npm start` | Start the API with Node. |
| `backend` | `npm test` | Not implemented; the current placeholder exits with an error. |
| `frontend` | `npm run dev` | Start the Vite development server. |
| `frontend` | `npm run build` | Create the production bundle in `frontend/dist`. |
| `frontend` | `npm run preview` | Preview the production bundle locally after building. |
| `frontend` | `npm run lint` | Run Oxlint. |

There is currently no automated test suite.

## Architecture

```text
Browser
  └─ React dashboard (frontend/src)
       └─ Axios service (frontend/src/services/api.js)
            └─ Express REST API (backend/server.js)
                 ├─ Incident routes (backend/routes/incidentRoutes.js)
                 ├─ Mongoose model (backend/models/Incident.js)
                 └─ MongoDB
```

- **Frontend:** React 19 and Vite. `App.jsx` loads incidents and coordinates create, status-update, and delete actions. `IncidentForm`, `IncidentCard`, and `StatsBar` provide the main UI pieces. Axios sends requests to the configured API base URL.
- **Backend:** Express 5 provides the health check and `/api/incidents` routes. CORS and JSON request parsing are enabled in `server.js`. The error middleware converts Mongoose validation and invalid-ID errors to JSON responses.
- **Persistence:** Mongoose stores incidents in MongoDB. The model enables `createdAt` and `updatedAt` timestamps. The database name in the default local URI is `opspulse`.
- **Request flow:** The browser calls the Axios service, Express dispatches to the incident router, and the router reads or writes `Incident` documents through Mongoose.

## Data model

Each incident contains:

| Field | Type and rules |
| --- | --- |
| `serviceName` | Required trimmed string, maximum 100 characters. |
| `severity` | `Low`, `Medium`, `High`, or `Critical`; defaults to `Medium`. |
| `status` | `Open`, `Investigating`, or `Resolved`; defaults to `Open`. |
| `description` | Required trimmed string, maximum 1,000 characters. |
| `createdAt`, `updatedAt` | Automatically maintained timestamps. |

## API

Base URL: `http://localhost:5000`

| Method | Path | Behavior |
| --- | --- | --- |
| `GET` | `/health` | Returns `{ "status": "ok" }`. |
| `GET` | `/api/incidents` | Returns all incidents, newest first. Optional exact-match filters: `status` and `severity`. |
| `POST` | `/api/incidents` | Creates an incident; returns `201` and the created document. |
| `PATCH` | `/api/incidents/:id` | Updates any supplied `status`, `severity`, and/or `description` fields. |
| `DELETE` | `/api/incidents/:id` | Deletes an incident and returns `{ "deleted": true, "id": "..." }`. |

There is no `GET /api/incidents/:id` endpoint.

### Example requests

List open critical incidents:

```powershell
curl.exe "http://localhost:5000/api/incidents?status=Open&severity=Critical"
```

Create an incident:

```powershell
curl.exe -X POST "http://localhost:5000/api/incidents" `
  -H "Content-Type: application/json" `
  -d '{"serviceName":"payments-api","severity":"High","status":"Open","description":"Elevated payment failures."}'
```

Update an incident (replace `<id>` with a MongoDB document ID):

```powershell
curl.exe -X PATCH "http://localhost:5000/api/incidents/<id>" `
  -H "Content-Type: application/json" `
  -d '{"status":"Investigating"}'
```

### Responses and errors

- A successful list or update returns `200`; creation returns `201`.
- Missing records return `404` with an `error` message.
- Mongoose validation failures and invalid MongoDB IDs return `400`.
- Other unhandled errors return `500` by default.

## Known limitations

- **No authentication or authorization.** Anyone who can reach the API can read, create, update, and delete incidents. Do not expose it publicly without adding access controls.
- **CORS is unrestricted.** The current `cors()` setup allows requests from any origin; restrict this before deployment.
- **No pagination or retention policy.** The list endpoint fetches every matching record, newest first.
- **No live updates.** The dashboard loads on startup and refreshes after filters or user actions; it does not poll or use WebSockets.
- **Summary counts follow the active filters.** The backend returns filtered incidents, and the summary is calculated from that response rather than all database records.
- **The UI only exposes status updates.** The API also accepts severity and description changes via `PATCH`, but the dashboard does not currently offer those controls.
- **Update fields cannot be cleared with empty values.** The route only applies truthy values from a `PATCH` body; `serviceName` is not currently patchable.
- **Request shapes are not explicitly checked.** In particular, `POST` does not validate that the JSON body is an object before passing it to Mongoose.
- **Health is basic.** `/health` returns a simple API status and does not provide detailed readiness or database diagnostics.
- **Database/network failures are not distinguished.** Unhandled backend errors, including database connectivity failures, generally use the default `500` response.
- **Some client-facing API errors are generic.** The frontend falls back to general messages when an Axios error has no backend-provided error message.
- **Automated tests are absent.** The backend `npm test` command is only a placeholder; the frontend provides build and lint commands but no test script.

## Project layout

```text
backend/
  middleware/errorHandler.js
  models/Incident.js
  routes/incidentRoutes.js
  server.js
frontend/
  src/
    components/
    services/api.js
    App.jsx
    App.css
    index.css
  index.html
  vite.config.js
```

## AI development experience (Code0)

Code0 was used to analyze API behavior and perform a focused bug-hunt across the incident routes, error middleware, and frontend error handling. Findings were independently checked against the source before they were documented or acted on.

The Code0 development notes record these tasks:

1. **End-to-end request and error-flow trace:** Followed `POST /api/incidents` through the route, `Incident` model, and error middleware to map Mongoose `ValidationError` and `CastError` responses. The routes were independently checked to confirm there is no `GET /api/incidents/:id` endpoint, and the `400` JSON error behavior was verified.
2. **Bug-hunter audit of routes and error handling:** Checked the routes, error middleware, and frontend error flow. The audit identified the lack of an explicit non-object request-body guard, database/network failures returning `500` instead of `503`, and generic Axios error messaging. The form error path was restored; the remaining gaps were documented for follow-up in the limitations above.
