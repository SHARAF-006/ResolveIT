
# ResolveIT

ResolveIT is an IT Service Management (ITSM) and ticket-tracking application built using the MERN stack. It helps IT support teams manage, prioritize, track, and resolve technical issues efficiently.

## Project Objectives

- Simplify IT support ticket management.
- Monitor ticket status and priority.
- Provide a centralized dashboard for support activities.
- Store and manage ticket data using MongoDB.
- Provide a responsive and user-friendly interface.

## Features

- Dashboard with ticket statistics and analytics.
- Create, edit, and delete support tickets.
- Search and filter tickets.
- Priority and status management.
- Interactive Kanban board.
- Light and dark modes.
- Responsive user interface.
- MongoDB data persistence.
- REST API integration.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js, Vite, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Charts | Recharts |
| Icons | Lucide React |
| API Integration | Axios |
| Notifications | React Hot Toast |
| Middleware | CORS, Helmet, dotenv |

## System Architecture

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Axios API Service]
    C --> D[Express REST API]
    D --> E[Controllers]
    E --> F[Mongoose Models]
    F --> G[(MongoDB Database)]
```

## Project Structure

```text
ResolveIT/
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── hooks/
│       ├── pages/
│       ├── services/
│       └── utils/
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── app.js
│   └── server.js
├── screenshots/
│   ├── dashboard.png
│   ├── tickets.png
│   ├── kanban.png
│   └── dark-mode.png
└── README.md
```

## Prerequisites

- Node.js
- npm
- MongoDB or MongoDB Atlas
- Modern web browser

## Local Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/SHARAF-006/ResolveIT.git
cd ResolveIT
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Configure backend environment

Create a `.env` file inside the server folder.

```env
PORT=5000
CLIENT_URL=http://localhost:5173
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB connection string with your own credentials.

### 4. Start the backend

```bash
npm run dev
```

### 5. Install frontend dependencies

Open a new terminal from the project root.

```bash
cd client
npm install
```

### 6. Configure frontend environment

Create a `.env` file inside the client folder if a custom API URL is required.

```env
VITE_API_URL=http://localhost:5000/api
```

### 7. Start the frontend

```bash
npm run dev
```

Open the application:

http://localhost:5173

Never commit environment files containing sensitive credentials.

## REST API

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/health | Check API health |
| GET | /api/tickets | Retrieve all tickets |
| POST | /api/tickets | Create a ticket |
| GET | /api/tickets/:id | Retrieve a specific ticket |
| PATCH | /api/tickets/:id | Update a ticket |
| DELETE | /api/tickets/:id | Delete a ticket |

The backend uses Express and Mongoose for request handling, validation, and database operations.

## Application Screenshots

### Dashboard

![Dashboard](screenshots/dashboard.png)

### Ticket Management

![Ticket Management](screenshots/tickets.png)

### Kanban Board

![Kanban Board](screenshots/kanban.png)

### Dark Mode

![Dark Mode](screenshots/dark-mode.png)

## Testing and Verification

The application was manually tested using a local development environment connected to MongoDB Atlas.

| Test Case | Expected Result | Status |
|---|---|---|
| Database connection | MongoDB connects successfully | Passed |
| Ticket creation | New tickets are created | Passed |
| Data persistence | Tickets remain after refreshing | Passed |
| Priority filtering | Matching tickets are displayed | Passed |
| Clear filters | All tickets are displayed | Passed |
| Status update | Ticket status changes correctly | Passed |
| Dashboard statistics | Ticket counts update correctly | Passed |
| Kanban board | Tickets appear under their respective statuses | Passed |
| Dark mode | Interface switches to dark theme | Passed |
| Ticket deletion | Deleted ticket disappears and counts update | Passed |

### Frontend Quality Checks

The following commands can be used from the project root:

```bash
npm --prefix client run lint
npm --prefix client run build
```

Frontend lint and production build checks passed successfully. The production build completed in 1.47 seconds.

## Code0 AI Usage
Code0 was used as an AI-assisted development tool during the development of ResolveIT.

| Activity | How Code0 Helped | Independent Verification | Outcome |
|---|---|---|---|
| Backend architecture | Reviewed backend structure and MongoDB schema | Verified database connectivity and ticket persistence | Working backend |
| API integration | Reviewed frontend and backend communication | Tested ticket creation, updates and deletion | Functional API integration |
| Ticket management | Assisted with ticket management implementation | Manually tested ticket creation, filtering and deletion | Working ticket management |
| Kanban board | Assisted with Kanban board implementation | Verified ticket status and board display | Functional Kanban board |
| Code quality | Assisted with identifying and fixing lint issues | Lint check passed successfully | Code quality improvements |
 
AI-generated suggestions were reviewed and application functionality was independently tested in a local development environment.

## Deployment

The application currently runs in a local development environment with MongoDB Atlas.

Public frontend and backend deployment URLs are not currently available.

## Known Limitations

- User authentication and authorization are not implemented.
- Automated backend testing is not configured.
- Production deployment is not configured.
- Pagination is not implemented for large ticket collections.

## Future Enhancements

- User authentication and role-based access control.
- Ticket assignment to support engineers.
- Email notifications.
- Ticket comments and activity history.
- Automated frontend and backend testing.
- Pagination and advanced reporting.
- Cloud deployment and CI/CD integration.

## Author

**Mohamed Sharafaras**

GitHub: https://github.com/SHARAF-006
