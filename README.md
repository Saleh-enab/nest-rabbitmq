# Nest RabbitMQ Gateway

This project is a small NestJS API gateway that publishes order events to RabbitMQ.

The gateway exposes an HTTP endpoint, connects to RabbitMQ through Nest's `RMQ` transport, and publishes order payloads to the configured queue.

## What is included

- NestJS API gateway
- RabbitMQ with the management plugin via Docker Compose
- A configured RMQ client named `ORDER_SERVICE`
- A queue named `order_queue`

## Prerequisites

- Node.js 20 or newer
- pnpm
- Docker and Docker Compose

## Project structure

- `apps/api-gateway/src/main.ts` bootstraps the HTTP server
- `apps/api-gateway/src/api-gateway.module.ts` configures the RabbitMQ client
- `apps/api-gateway/src/api-gateway.controller.ts` exposes the HTTP endpoint that publishes events
- `docker-compose.yaml` starts RabbitMQ locally

## Setup

Install dependencies:

```bash
pnpm install
```

Start RabbitMQ:

```bash
docker-compose up -d
```

RabbitMQ will be available at:

- AMQP: `amqp://admin:admin@localhost:5672`
- Management UI: `http://localhost:15672`

Login credentials for the management UI:

- Username: `admin`
- Password: `admin`

## Run the gateway

Start the Nest application in development mode:

```bash
pnpm run start:dev
```

By default the server listens on port `3000`.

## API

### Create an order

`POST /api/order`

Example request:

```bash
curl -X POST http://localhost:3000/api/order \
	-H "Content-Type: application/json" \
	-d '{"id":1,"product":"Keyboard","quantity":2}'
```

Example response:

```json
{
  "message": "Order created successfully"
}
```

## RabbitMQ behavior

The gateway is configured to publish to the `order_queue` queue using the `ORDER_SERVICE` RMQ client.

When the gateway successfully connects to RabbitMQ and publishes an event, RabbitMQ will create the queue automatically if it does not already exist.

If the queue does not appear in RabbitMQ:

- Make sure RabbitMQ is running in Docker
- Verify the credentials in `apps/api-gateway/src/api-gateway.module.ts`
- Confirm the gateway can reach `localhost:5672`
- Trigger the `POST /api/order` endpoint at least once

## Useful commands

```bash
pnpm run start:dev
pnpm run build
pnpm run lint
pnpm run test
docker-compose up -d
docker-compose down
```

## Notes

This repository currently contains the API gateway only. If you add consumers such as an order service, they should subscribe to the same RabbitMQ queue or event pattern used by the gateway.
