# Architecture

Reuse Hub is organized as a client/server monorepo. The React client communicates with REST
endpoints through a centralized Axios service. Shared authentication state uses Context API.

The client groups route-level screens under `client/src/pages`, shared layout components under
`client/src/components`, authentication state under `client/src/context`, and HTTP configuration
under `client/src/services`.

The Express server separates database configuration, middleware, Mongoose models, routes, and
utilities under `server/src`. Route modules currently contain their handlers; centralized error
middleware provides consistent JSON responses.

The request flow is:

1. A page calls the shared Axios client.
2. Express routes apply authentication and authorization middleware where needed.
3. Route handlers read or update Mongoose models.
4. The response is returned in the documented `{ success, message, data }` shape.

Database models include User, Item, ExchangeRequest, CommunityRequest, Notification, and Report.
Ownership and role checks are enforced server-side for protected mutations. Database-independent
Express smoke tests live under `server/test`; MongoDB-backed workflow checks are documented in
`docs/testing.md`.
