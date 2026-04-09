# Nest RabbitMQ Monorepo

This repository is a NestJS monorepo that demonstrates an event-driven workflow with RabbitMQ.

An HTTP request enters the API gateway, the gateway publishes an order event to RabbitMQ, and the downstream microservices consume and forward related events through their own queues.

## Services

- `api-gateway`: HTTP entrypoint that publishes new orders to RabbitMQ
- `order-service`: consumes new orders, then forwards them to payment and notification flows
- `payment-service`: consumes payment requests and emits payment success events
- `notification-service`: consumes order and payment notifications and logs them

## Message flow

1. `POST /api/order` is sent to the API gateway.
2. The gateway emits the `order_created` event to the `order_queue` queue.
3. `order-service` consumes `order_created`.
4. `order-service` emits `process_payment` to `payment_queue`.
5. `order-service` also emits `send_notification` to `notification_queue`.
6. `payment-service` consumes `process_payment` and emits `payment_successful` to `notification_queue`.
7. `notification-service` consumes `send_notification` and `payment_successful`.

## RabbitMQ queues

- `order_queue`
- `payment_queue`
- `notification_queue`

RabbitMQ management UI:

- `http://localhost:15672`

AMQP connection string used by the apps:

- `amqp://admin:admin@localhost:5672`

## Project structure

- `apps/api-gateway/src/main.ts` bootstraps the HTTP server
- `apps/api-gateway/src/api-gateway.module.ts` registers the RMQ client used by the gateway
- `apps/api-gateway/src/api-gateway.controller.ts` exposes the order endpoint
- `apps/order-service/src/main.ts` starts the order microservice
- `apps/order-service/src/order-service.controller.ts` handles `order_created`
- `apps/payment-service/src/main.ts` starts the payment microservice
- `apps/payment-service/src/payment-service.controller.ts` handles `process_payment`
- `apps/notification-service/src/main.ts` starts the notification microservice
- `apps/notification-service/src/notification-service.controller.ts` handles notification events
- `docker-compose.yaml` starts RabbitMQ

## Prerequisites

- Node.js 20 or newer
- pnpm
- Docker and Docker Compose

## Setup

Install dependencies:

```bash
pnpm install
```

Start RabbitMQ:

```bash
docker-compose up -d
```

Stop RabbitMQ when you are done:

```bash
docker-compose down
```

## Running the apps

Start each app in a separate terminal:

```bash
pnpm exec nest start api-gateway --watch
pnpm exec nest start order-service --watch
pnpm exec nest start payment-service --watch
pnpm exec nest start notification-service --watch
```

The API gateway listens on port `3000` by default.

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

## How the queue gets created

The RMQ clients in the services declare their target queues when they connect to RabbitMQ.

If a queue does not show up in RabbitMQ, check the following:

- RabbitMQ is running in Docker
- The relevant microservice has been started
- The AMQP URL in the code matches the Docker credentials
- The gateway has sent at least one order event

## Useful commands

```bash
pnpm exec nest start api-gateway --watch
pnpm exec nest start order-service --watch
pnpm exec nest start payment-service --watch
pnpm exec nest start notification-service --watch
pnpm exec nest build
pnpm exec nest start api-gateway
docker-compose up -d
docker-compose down
```

## Notes

This repository is focused on the messaging flow rather than persistence or business rules. The service handlers currently log incoming messages and forward events through RabbitMQ.
