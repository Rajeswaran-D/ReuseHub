# Campus Reuse Hub

Campus Reuse Hub is a campus-focused reuse marketplace where students can donate, exchange, sell,
and request items. It helps keep useful goods in circulation and connects students with nearby
campus resources.

**Public repository:** [Rajeswaran-D/ReuseHub](https://github.com/Rajeswaran-D/ReuseHub)

## Features

- Student registration, login, and editable profiles
- Browse, search, filter, sort, create, edit, and delete item listings
- Donation, exchange, and sale listings, with prices for items offered for sale
- Exchange requests with owner approval, cancellation, and completion workflows
- Community board for posting and fulfilling resource requests
- Notifications for request activity
- Personal dashboards and campus reuse impact metrics
- Admin views for users, listings, reports, and platform statistics
- Server-side authorization for protected actions

## Screenshot and demo

The screenshot below was captured from the running local application. There is no hosted live demo
yet; follow the setup instructions to run the project locally.

![Campus Reuse Hub home page](docs/home.png)

## Technologies

- **Frontend:** React, Vite, Tailwind CSS, React Router, Axios, Lucide React
- **Backend:** Node.js and Express
- **Database/ODM:** MongoDB and Mongoose
- **Authentication:** JWT and bcrypt password hashing
- **Quality tools:** Prettier, Oxlint, and Node.js built-in test runner

## Architecture

The project is a client/server monorepo. The browser UI calls the shared Axios client, which sends
requests to the Express API. Vite proxies `/api` requests during development. Express routes apply
authentication and authorization middleware, call Mongoose models, and return JSON responses
backed by MongoDB.

```text
Browser
  -> React pages and shared components (client/src)
  -> Axios service (/api)
  -> Express routes and middleware (server/src)
  -> Mongoose models
  -> MongoDB
```

Client code is grouped into `client/src/pages`, `client/src/components`, `client/src/context`, and
`client/src/services`. Server code is grouped into `server/src/config`, `server/src/middleware`,
`server/src/models`, `server/src/routes`, and `server/src/utils`. Additional details are in the
[architecture notes](docs/architecture.md) and [API reference](docs/api-documentation.md).

## Requirements

- Node.js and npm
- MongoDB running locally or a MongoDB Atlas connection

## Setup and installation

1. Clone the public repository and install dependencies:

   ```sh
   git clone https://github.com/Rajeswaran-D/ReuseHub.git
   cd ReuseHub
   npm install
   npm install --prefix client
   npm install --prefix server
   ```

2. Create the server environment file.

   PowerShell:

   ```powershell
   Copy-Item .env.example server/.env
   ```

   macOS/Linux:

   ```sh
   cp .env.example server/.env
   ```

3. Edit `server/.env`. Set `MONGODB_URI` to your MongoDB connection string and replace the example
   `JWT_SECRET` with a long, randomly generated secret. `PORT` and `CLIENT_URL` can be adjusted as
   needed. Local `.env` files are ignored by Git; never commit credentials.

## Run the application

1. Start MongoDB.
2. From the repository root, start the API and frontend together:

   ```sh
   npm run dev
   ```

3. Open [http://localhost:5173](http://localhost:5173). The API health check is at
   [http://localhost:5000/api/health](http://localhost:5000/api/health).

Useful root commands:

| Command                | Purpose                                    |
| ---------------------- | ------------------------------------------ |
| `npm run dev`          | Start the frontend and API for development |
| `npm run build`        | Build the frontend for production          |
| `npm start`            | Start the API                              |
| `npm run lint`         | Lint the client                            |
| `npm test`             | Run the server smoke tests                 |
| `npm run format`       | Format supported source and documentation  |
| `npm run format:check` | Check formatting without modifying files   |

To load sample users and listings, run `npm run seed --prefix server`. **This resets data in the
configured database. Use it only with a disposable development database, never production.** Seed
accounts use the password `Campus123!`.

## AI development experience: Code0

GitHub Copilot in VS Code (Code0) was used as a development assistant to understand the existing
application, implement and refine client/API features, debug issues, and improve tests and project
documentation. Code0 suggestions were reviewed against the source and verified with builds, lint,
automated tests, and local API/browser workflows; AI output was not treated as proof of correctness.

Specific Code0-assisted tasks:

1. **Understanding and documenting the architecture:** traced the React-to-Express-to-Mongoose
   flow and documented the project structure and API surface. Independently checked the docs against
   the mounted routes, models, and client service.
2. **Developing client components and integration:** assisted with React pages, routing, shared auth
   state, and the Axios client. Independently verified the production build and browser flows for
   registration, listings, requests, notifications, and public pages.
3. **Creating and checking API/database workflows:** assisted with account, listing, exchange, and
   community request endpoints backed by Mongoose. Independently exercised multi-user API workflows
   against MongoDB, including authorization and request status transitions; temporary test data was
   removed afterward.
4. **Debugging, refactoring, and testing:** helped resolve client lint and hook issues, align shared
   formatting, and add API smoke tests. Independently ran the formatter, client lint, production
   build, and server tests.

See [Code0 usage notes](docs/CODE0_USAGE.md) and the [testing guide](docs/testing.md) for verification
details and limitations.
