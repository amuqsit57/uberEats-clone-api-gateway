# UberEats Clone API Gateway

Central API Gateway for routing client requests to backend microservices.

## Routes

- `GET /health` -> gateway health
- `/api/auth/*` -> Auth Service (`AUTH_SERVICE_URL`)
- `/api/orders/*` -> Orders Service (`ORDERS_SERVICE_URL`)

## Environment Variables

Copy `.env.example` to `.env` and adjust values if needed.

- `PORT`: Gateway port (default `5002`)
- `FRONTEND_ORIGIN`: Allowed CORS origin
- `AUTH_SERVICE_URL`: Auth service base URL
- `ORDERS_SERVICE_URL`: Orders service base URL

## Run

```bash
npm install
npm run dev
```

## Example with existing services

If your services are running on:
- Auth Service: `http://localhost:5000`
- Orders Service: `http://localhost:5001`

Then use the gateway on:
- Gateway: `http://localhost:5002`

Example requests:
- `POST http://localhost:5002/api/auth/login`
- `GET http://localhost:5002/api/orders/user/my-orders`
