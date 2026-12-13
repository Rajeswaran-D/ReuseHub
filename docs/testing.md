# Testing

## Automated checks

Run the API smoke tests and client production build from the repository root:

```sh
npm test
npm run build
npm run format:check
npm run lint
```

The server tests start the Express app on an ephemeral local port and cover the health endpoint,
registration input validation (without a database connection), and the standard not-found response.
They do not replace end-to-end tests against MongoDB or a browser.

## Manual API and database workflow

Start MongoDB and the API, then use Postman to exercise:

1. Register two users.
2. Create an item as the owner.
3. Submit a request as the second user.
4. Verify duplicate and self-request rejection.
5. Accept and then complete the request.
6. Confirm item reservation and completion.
7. Verify dashboard and impact counts.
8. Verify invalid JWT and unauthorized editing are rejected.

For client lint feedback, run `npm run lint --prefix client`. Address any reported warnings before
release. Verify the registration, listing, request, and profile workflows in a browser against the
running API and a disposable MongoDB database.
