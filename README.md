# Campus Reuse Hub

Campus Reuse Hub helps students donate, exchange, and sell items within their campus community. The
application uses MongoDB as the source of truth for accounts, listings, requests, notifications,
and impact data.

## Features

- Student registration and profiles, including course, department, year, and contact details
- Item listings and discovery by category, condition, listing type, and search
- Donation, exchange, and sale listings, with prices for items that are for sale
- Exchange requests, community requests, notifications, and dashboards
- Administrative review tools

## Technology

- **Client:** React, Vite, Tailwind CSS, React Router, Axios, and Lucide React
- **API:** Node.js, Express, and Mongoose
- **Database:** MongoDB
- **Authentication:** JWT and bcrypt password hashing

## AI-assisted development

GitHub Copilot in VS Code (Code0) assisted with repository organization, formatting, and
documentation updates. See [Code0 usage](docs/CODE0_USAGE.md) for the scope of assistance and
verification notes.

## Prerequisites

- Node.js and npm
- MongoDB running locally or a MongoDB Atlas connection

## Getting started

1. Install the root, client, and server dependencies:

   ```sh
   npm install
   npm install --prefix client
   npm install --prefix server
   ```

2. Create the server environment file and configure it:

   ```powershell
   Copy-Item .env.example server/.env
   ```

   Set `MONGODB_URI` to your MongoDB connection string and replace `JWT_SECRET` with a long,
   randomly generated secret. `PORT` and `CLIENT_URL` can also be adjusted as needed. Local `.env`
   files are ignored by Git; never commit secrets or replace the shareable `.env.example` with real
   credentials.

3. Start MongoDB, then run the client and API together from the repository root:

   ```sh
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173). The API health check is available at
   [http://localhost:5000/api/health](http://localhost:5000/api/health).

## Useful commands

| Command                | Description                                  |
| ---------------------- | -------------------------------------------- |
| `npm run dev`          | Start the client and API in development mode |
| `npm run build`        | Create a production client build             |
| `npm start`            | Start the API                                |
| `npm run lint`         | Lint the client                              |
| `npm test`             | Run the server tests                         |
| `npm run format`       | Format supported project files               |
| `npm run format:check` | Check formatting without changing files      |

## Seed data

Run `npm run seed --prefix server` to reset the configured database with example accounts,
profiles, items, requests, notifications, and a report. The seed accounts use the password
`Campus123!`. Use the seed script only with a disposable development database, never production.

## Project layout

```text
client/
  src/
    components/layout/  Shared application shell
    context/            Authentication context and hook
    pages/              Route-level screens
    services/           API client
server/
  src/
    config/              Database connection
    middleware/          Authentication and error handling
    models/              Mongoose schemas
    routes/              API endpoints and handlers
    utils/               Shared server helpers
  test/                  Database-independent API smoke tests
docs/                    Architecture, API, testing, and AI-use notes
```

See the [API documentation](docs/api-documentation.md), [architecture notes](docs/architecture.md),
and [testing guide](docs/testing.md) for more detail.
