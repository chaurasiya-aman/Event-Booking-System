# Evently — Event Ticket Booking System

Evently is a responsive React frontend for discovering, filtering, booking, and managing event tickets. It uses mock data so it can run independently of the backend. The API service layer is prepared for a REST backend.

## Features

- Customer home, category discovery, search, filtering, sorting, and event details
- Ticket quantity selection with dynamic totals
- Mock login, registration, logout, and role-aware navigation
- Mock booking history and cancellation confirmation
- Admin dashboard, event management, event forms, seat addition, and deletion
- Responsive customer and admin layouts
- Loading, validation, empty, sold-out, and modal states
- Vitest and React Testing Library frontend tests

## Frontend stack

- React 19
- Vite
- JavaScript ES6+
- Tailwind CSS 4
- React Router DOM
- Axios
- React Context API
- Lucide React

## Run locally

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL printed by the development server, normally `http://localhost:5173`.

Copy `.env.example` to `.env` and set the API server origin. Do not include `/api` in this value because the service endpoint paths already include it.

```env
VITE_API_BASE_URL=http://localhost:3000
```

## Demo authentication

This is temporary frontend-only mock authentication and is not secure.

- Log in with any valid email and password of at least 6 characters.
- Use an email containing `admin` to open the admin workspace.

## Frontend validation

```bash
npm run lint
npm run test:run
npm run build
```

## API integration

The following service modules are ready for backend integration:

- `src/services/authService.js`
- `src/services/eventService.js`
- `src/services/bookingService.js`
- `src/services/apiClient.js`

Authentication service endpoints are `/api/auth/register` and `/api/auth/login`, both using the shared `VITE_API_BASE_URL`.
The current application does not call unavailable backend endpoints. API response and persistence switching should happen through these service modules and shared contexts.

## My AI Usage

- AI tool: GitHub Copilot using the Copilot SDK in VS Code.
- I used Copilot to scaffold the Vite/Tailwind frontend structure, design reusable components, implement mock customer and admin workflows, prepare API service modules, and write frontend Vitest/React Testing Library cases.
- Copilot also assisted with validation, linting, production builds, and identifying package or framework-specific issues.
- AI accelerated repetitive setup and implementation. I reviewed and guided the changes, kept backend implementation outside the frontend scope, and used automated lint, tests, and builds to verify the result.
