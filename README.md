# Event Ticket Booking System

Event Ticket Booking System is a full-stack event discovery and ticket booking project. The React frontend provides customer and administration interfaces, while the Node.js and Express backend provides a REST API backed by SQLite through Prisma.

The project is currently in active development. Authentication and booking APIs have been started, and the frontend includes mock data and reusable API service modules. Event administration APIs, complete frontend-to-backend integration, and final end-to-end validation are ongoing or planned work.

## Key Features

### Implemented or available

- Customer event discovery, search, filtering, sorting, and event-detail screens
- Ticket quantity selection and booking summary components
- Customer booking history and booking cancellation interface
- Mock login, registration, logout, and role-aware frontend navigation
- Admin dashboard, event-management, event-form, seat-management, and deletion interfaces
- JWT-based login and registration backend support
- bcrypt password hashing
- SQLite persistence through Prisma
- Server-side JWT logout with revoked-token tracking
- Authenticated booking creation, reading, updating, and cancellation
- Responsive customer and admin layouts
- Vitest and React Testing Library frontend tests

### Planned or not yet fully integrated

- Complete event CRUD APIs and event search APIs
- Complete frontend integration for every backend endpoint
- Admin-protected event and booking administration APIs
- Automated backend test suite
- Production deployment configuration
- Payment processing
- Email notifications
- Refresh-token authentication and automatic token renewal
- Booking analytics and reporting

## Technology Stack

### Frontend

- React 19
- Vite 7
- JavaScript
- Tailwind CSS 4
- React Router DOM 7
- Axios
- React Hook Form
- Lucide React
- React Context API
- Vitest
- React Testing Library

### Backend

- Node.js
- Express.js
- SQLite
- Prisma ORM
- bcryptjs
- JSON Web Tokens
- dotenv
- CORS
- cookie-parser

## Project Folder Structure

```text
Event-Booking-System/
|-- README.md
|-- backend/
|   |-- app.js
|   |-- .env.example
|   |-- package.json
|   |-- controllers/
|   |   |-- booking.js
|   |   `-- user.js
|   |-- db/
|   |   |-- prisma.js
|   |   `-- event-booking.db
|   |-- middleware/
|   |   `-- authenticate.js
|   |-- models/
|   |-- prisma/
|   |   `-- schema.prisma
|   `-- routes/
|       |-- booking.js
|       `-- user.js
`-- frontend/
    |-- .env.example
    |-- package.json
    |-- vite.config.js
    |-- public/
    `-- src/
        |-- components/
        |-- context/
        |-- data/
        |-- hooks/
        |-- pages/
        |-- routes/
        |-- services/
        |-- test/
        `-- utils/
```

## Prerequisites

- Node.js 20 or newer
- npm
- A terminal with access to the project directory

## Installation

Clone the repository and install frontend and backend dependencies separately.

```bash
git clone <repository-url>
cd Event-Booking-System

cd backend
npm install

cd ../frontend
npm install
```

## Environment Configuration

### Backend

Create `backend/.env` from the backend environment example:

```bash
cd backend
Copy-Item .env.example .env
```

The backend environment example contains:

```env
PORT=8080
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=15m
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Use a strong, unique JWT secret. Do not commit the real secret or `backend/.env` to source control.

Environment variables:

| Variable | Purpose |
|---|---|
| `PORT` | Port used by the Express server |
| `JWT_SECRET` | Secret used to sign and verify JWT access tokens |
| `JWT_EXPIRES_IN` | Intended access-token lifetime |
| `CLIENT_URL` | Allowed frontend origin for CORS or application configuration |
| `NODE_ENV` | Runtime mode, such as `development` or `production` |

### Frontend

Create `frontend/.env` from the frontend environment example:

```bash
cd ../frontend
Copy-Item .env.example .env
```

Configure the API base URL:

```env
VITE_API_BASE_URL=http://localhost:8080
```

Restart the Vite development server after changing environment variables.

## Database Setup with Prisma

The Prisma SQLite datasource is configured in `backend/prisma/schema.prisma`:

```prisma
datasource db {
  provider = "sqlite"
  url      = "file:../db/event-booking.db"
}
```

From the backend directory, create or update the SQLite database and generate Prisma Client:

```bash
cd backend
npm run db:push
npm run db:generate
```

Stop a running backend process before Prisma generation if the generated engine file is locked. The database is stored at:

```text
backend/db/event-booking.db
```

## Running the Application

### Run the backend

```bash
cd backend
npm run dev
```

The backend uses `PORT=8080` when configured through the example environment file. The Express entry point starts the server using `app.js`.

Available backend npm scripts:

| Script | Purpose |
|---|---|
| `npm start` | Start the API with Node.js |
| `npm run dev` | Start the API with nodemon |
| `npm run db:push` | Create or update the SQLite database from Prisma schema |
| `npm run db:generate` | Generate the Prisma Client |

### Run the frontend

Open a second terminal:

```bash
cd frontend
npm run dev
```

Vite normally serves the application at `http://localhost:5173`.

### Frontend validation scripts

```bash
cd frontend
npm run lint
npm run test:run
npm run build
```

For a one-time Vitest run, use `npm run test:run`. `npm test` starts Vitest in its normal watch mode, and `npm run preview` serves the production build locally.

## API Documentation

The REST API is under active development. The endpoint documentation below reflects routes that are currently implemented in the backend. Additional endpoint documentation should be added as event CRUD, search, and administration routes are completed.

### Authentication

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register a customer account |
| POST | `/api/auth/login` | Public | Authenticate a user and return a JWT |
| POST | `/api/auth/logout` | Bearer token | Revocation of the current JWT |

Registration requires `name`, `email`, and `password`. Login requires `email` and `password`.

### Bookings

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| POST | `/api/events/:id/book` | Bearer token | Create a booking and reserve tickets |
| GET | `/api/bookings` | Bearer token | Read the authenticated user's bookings |
| GET | `/api/bookings/:id` | Bearer token | Read one of the authenticated user's bookings |
| PUT | `/api/bookings/:id` | Bearer token | Change the confirmed booking ticket quantity |
| DELETE | `/api/bookings/:id` | Bearer token | Cancel a confirmed booking and restore seats |

Booking API implementation uses Prisma transactions to update seat availability and booking records consistently.

### Not Yet Implemented

The Prisma `Event` model exists, and the frontend service module defines event endpoints, but complete backend event routes and admin event authorization are not yet implemented. The following are planned, not currently documented as available backend endpoints:

- `POST /api/events`
- `GET /api/events`
- `GET /api/events/search`
- `GET /api/events/:id`
- `PUT /api/events/:id`
- `DELETE /api/events/:id`
- Admin seat-management operations

Protected API requests should use:

```http
Authorization: Bearer <jwt-token>
```

## Security Notes

- Passwords are stored as bcrypt hashes.
- JWT secrets must be kept private.
- Public registration does not grant administrator privileges.
- Revoked logout tokens are stored as hashes rather than the full JWT value.
- The frontend currently contains mock authentication and mock event data in some areas.
- Production authorization, validation, rate limiting, and HTTP security hardening should be added before deployment.

## Testing

The current frontend test suite covers components and selected user interactions. Run it from the frontend directory:

```bash
npm run test:run
npm run lint
npm run build
```

Backend automated tests are not currently included by the package scripts.

## Future Improvements

- Implement and test complete event CRUD and search APIs
- Add admin role authorization for event and seat-management operations
- Replace remaining mock data with live Prisma-backed API responses
- Add complete booking endpoint integration on the frontend
- Add backend integration tests and API validation
- Add refresh tokens or a clearly defined short-lived token strategy
- Add payment and refund workflows
- Add email or SMS booking confirmations
- Add pagination, filtering, sorting, and audit logs
- Add API documentation with Swagger or OpenAPI
- Add a Docker configuration and deployment pipeline
- Improve CORS and production security configuration
- Add database migrations and seed data
- Add monitoring and structured logging

## My AI Usage

AI tools were used as development and learning aids during this project.

**ChatGPT** was used for understanding backend architecture, REST API design, Prisma schema planning, JWT authentication concepts, debugging, and technical guidance. It helped explain MVC separation, protected routes, database relationships, transaction behavior, environment configuration, and implementation trade-offs.

**GitHub Copilot** was used for frontend boilerplate, React component assistance, repetitive code generation, and development assistance where applicable. It assisted with frontend structure, reusable UI components, service modules, test setup, and repetitive implementation tasks.

All AI-generated suggestions were reviewed, tested, modified, and understood before they were incorporated. These tools were used as assistants rather than as a substitute for manual verification. AI suggestions did not automatically become final application code.

### Reflection

AI improved development speed by accelerating repetitive setup, providing starting points for implementation, and reducing time spent searching for framework syntax and debugging patterns. It helped explore alternative solutions and understand concepts such as JWT authorization, Prisma relationships, transaction handling, REST route structure, and React component organization.

This support also helped improve learning by explaining implementation choices and revealing relevant trade-offs. Implementation decisions, code review, testing, configuration choices, and final responsibility remain with me. The project was validated with available linting, builds, tests, Prisma schema validation, and manual endpoint or runtime checks where applicable.
