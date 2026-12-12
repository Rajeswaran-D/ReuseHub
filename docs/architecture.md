# Architecture

Reuse Hub uses a MERN monorepo. The React client communicates with REST endpoints through centralized Axios configuration. Shared authentication state uses Context API.

The Express server separates routes, middleware, Mongoose models, and utilities. Controllers are kept with route modules for this prototype, with centralized error handling and consistent JSON responses.

Database models include User, Item, ExchangeRequest, CommunityRequest, Notification, and Report. Ownership and role checks run on the server for every protected mutation.
