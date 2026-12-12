# API Documentation

All endpoints use `/api`. Successful responses follow `{ success, message, data }`; errors follow `{ success, message, errors }`.

## Authentication

- `POST /auth/register`
- `POST /auth/login`
- `GET /auth/me`
- `PATCH /auth/profile`

## Items

- `GET /items`
- `GET /items/mine`
- `GET /items/:id`
- `POST /items`
- `PATCH /items/:id`
- `DELETE /items/:id`
- `POST /items/:id/reports`

## Requests

- `POST /exchange-requests`
- `GET /exchange-requests/mine`
- `GET /exchange-requests/incoming`
- `PATCH /exchange-requests/:id/status`

## Other Modules

- `GET|POST /community-requests`
- `PATCH /community-requests/:id/status`
- `GET /dashboard`
- `GET /dashboard/impact`
- `GET /notifications`
- `PATCH /notifications/:id/read`
- `GET /admin/stats`
- `GET /admin/users`
- `GET /admin/items`
- `GET /admin/reports`
- `PATCH /admin/reports/:id`
