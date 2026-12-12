# ResolveIT

ResolveIT is an IT Service Management (ITSM) and ticket-tracking application built with the MERN stack. It helps a support team review incoming issues, manage their priority and status, and track work from creation through resolution.

## Project objectives

- Provide a clear overview of support activity and ticket status.
- Make it straightforward to create and manage IT support tickets.
- Keep ticket data in MongoDB and share updates across the dashboard, ticket list, and Kanban board.
- Offer a responsive interface with light and dark themes.

## Features

- **Dashboard and analytics:** ticket totals and status counts, seven-day ticket activity, status distribution, and recent tickets.
- **Ticket management:** create tickets, edit their details, and delete them with confirmation.
- **Search and filters:** search by title, description, or reporter; filter tickets by status, priority, and category.
- **Status and priority management:** use the application’s defined status and priority values while managing tickets.
- **Kanban board:** view tickets in Open, In Progress, and Resolved columns; drag tickets between columns or use the status selector.
- **Light and dark modes:** switch the workspace theme from the sidebar.
- **Responsive interface:** dashboard, ticket table, forms, and Kanban layout adapt to smaller viewports.
- **MongoDB persistence:** ticket creation, updates, and deletion use the Express API and Mongoose model.

## Technology stack

| Area | Technologies |
| --- | --- |
| Frontend | React, Vite, JavaScript, Recharts, Lucide React, Axios, React Hot Toast |
| Backend | Node.js, Express, Mongoose |
| Database | MongoDB |
| Supporting middleware | CORS, Helmet, dotenv |

## System architecture

```mermaid
flowchart LR
    User[Support team] --> UI[React client]
    UI --> Pages[Dashboard, Tickets, Kanban Board]
    Pages --> Hook[useTickets shared state]
    Hook --> Service[Axios ticket service]
    Service -->|HTTP /api| API[Express API]
    API --> Routes[Ticket routes and validation]
    Routes --> Controllers[Ticket controllers]
    Controllers --> Model[Mongoose Ticket model]
    Model --> DB[(MongoDB)]
    DB --> Model
    Model --> Controllers
    Controllers --> API
    API --> Service
    Service --> Hook
    Hook --> Pages
```

## Project structure

```text
ResolveIT/
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/     # Shared interface elements and ticket form
│       ├── hooks/          # Shared ticket state and actions
│       ├── pages/          # Dashboard, Tickets, and Kanban Board
│       ├── services/       # Axios API client
│       └── utils/          # Ticket enums, date formatting, and helpers
├── server/
│   ├── config/             # MongoDB connection
│   ├── controllers/        # Ticket request handlers
│   ├── middleware/         # Validation and error handling
│   ├── models/             # Mongoose schemas
│   ├── routes/             # API endpoint definitions
│   ├── app.js              # Express app and middleware setup
│   └── server.js           # Database connection and server startup
└── README.md
```

## Prerequisites

- Node.js and npm
- MongoDB, either a local instance or a MongoDB service
- A modern web browser

## Local installation and setup

1. Clone the repository and enter its directory:

   ```bash
   git clone https://github.com/SHARAF-006/ResolveIT.git
   cd ResolveIT
   ```

2. Install frontend dependencies:

   ```bash
   cd client
   npm install
   ```

3. Configure the frontend environment as described below.

4. In a separate terminal, install backend dependencies:

   ```bash
   cd server
   npm install
   ```

5. Configure the backend environment and ensure MongoDB is available.

6. Start the backend from the `server` directory:

   ```bash
   npm run dev
   ```

   The backend uses port `5000` by default and connects to MongoDB before it starts listening.

7. Start the frontend from the `client` directory:

   ```bash
   npm run dev
   ```

   Vite serves the client on port `5173` by default. Open `http://localhost:5173` in a browser.

## Environment configuration

Create local environment files for your setup. These examples contain placeholder values only; replace them with your own local configuration. Do not commit `.env` files or real credentials.

`client/.env`:

```dotenv
VITE_API_URL=http://localhost:5000/api
```

`server/.env`:

```dotenv
PORT=5000
CLIENT_URL=http://localhost:5173
MONGO_URI=<your-mongodb-connection-string>
```

`MONGO_URI` is required by the backend. `PORT` and `CLIENT_URL` have development defaults in the application. The Vite client uses the API URL shown above as its development default when `VITE_API_URL` is unset.

## REST API

All ticket endpoints are mounted under `/api/tickets`.

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Check whether the API is responding. |
| `GET` | `/api/tickets` | List tickets, newest first. |
| `POST` | `/api/tickets` | Validate and create a ticket. Returns the created ticket. |
| `GET` | `/api/tickets/:id` | Retrieve one ticket by its MongoDB ID. |
| `PATCH` | `/api/tickets/:id` | Validate and update the supplied ticket fields. |
| `DELETE` | `/api/tickets/:id` | Delete a ticket by ID. |

Ticket responses use a JSON envelope with a `success` property and, where applicable, a `data` property. The list response also includes `count`; deletion returns a success message. Invalid input and ticket IDs return client errors, and a missing ticket returns `404`.

## Application screenshots

Screenshots are not included yet. Add images to the repository and replace these placeholders when they are available.

| View | Screenshot |
| --- | --- |
| Dashboard | _Screenshot to be added_ |
| Ticket management | _Screenshot to be added_ |
| Kanban board | _Screenshot to be added_ |

## Testing and verification

Run frontend checks from the repository root:

```bash
npm --prefix client run lint
npm --prefix client run build
```

The backend `server/package.json` currently has a placeholder test script that exits with “Error: no test specified”; a backend automated test suite is not configured yet.

## Deployment

No live deployment URLs are configured in the project documentation yet. Add the actual URLs after deployment:

- **Frontend:** _Deployment URL to be added_
- **Backend API:** _Deployment URL to be added_

For production, configure the frontend API URL, backend client origin, port, and MongoDB connection through the deployment platform’s environment settings. Keep secrets out of source control.

## Future enhancements

- Add automated frontend and backend tests.
- Add user accounts, authentication, and role-based permissions.
- Add pagination and server-side search/filtering for larger ticket collections.
- Add ticket assignment, comments, and notifications.
- Add deployment automation and production monitoring.

## Author

**Mohamed Sharafaras** — author name verified from the repository’s Git commit history.
