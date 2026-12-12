# Testing

Run the API health check and exercise the workflows in Postman:

1. Register two users.
2. Create an item as the owner.
3. Submit a request as the second user.
4. Verify duplicate and self-request rejection.
5. Accept and then complete the request.
6. Confirm item reservation and completion.
7. Verify dashboard and impact counts.
8. Verify invalid JWT and unauthorized editing are rejected.

Run `npm run build --prefix client` for the frontend production build.
