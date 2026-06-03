# Observability

## Logging (Phase 1)

- Structured JSON in production
- Fields: `timestamp`, `level`, `requestId`, `userId`, `worldId`, `message`
- No passwords or tokens in logs

## Tracing

- Correlation ID middleware on API
- Pass `X-Request-Id` from web client

## Tools (later)

- **Sentry** — error tracking
- **Posthog** — product analytics (registrations, retention, DAU)
