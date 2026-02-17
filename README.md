# Webhook Server

A simple webhook server built with [Bun](https://bun.sh) that saves each incoming request payload to a separate JSON file.

## Setup

```sh
bun install
```

## Usage

```sh
bun run server.ts
```

The server starts on port `9999` and creates a `webhooks/` directory in the current folder.

## Sending a webhook

```sh
curl -X POST http://localhost:9999 \
  -H "Content-Type: application/json" \
  -d '{"event": "push", "repo": "my-app"}'
```

## Output

Each request is saved as a timestamped JSON file:

```
webhooks/
  2026-02-17T10-00-00-000Z.json
  2026-02-17T10-00-05-123Z.json
```
