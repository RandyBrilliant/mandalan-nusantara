# Production checklist

## Security

- [ ] Argon2 password hashing
- [ ] JWT access + refresh rotation
- [ ] Rate limiting on auth & sensitive endpoints
- [ ] CORS restricted to `WEB_URL`
- [ ] Helmet / security headers
- [ ] Secrets in platform vault (not git)

## Operations

- [ ] `/health` liveness, `/ready` checks DB + Redis
- [ ] Structured JSON logging + request IDs
- [ ] Graceful shutdown (drain HTTP, finish in-flight jobs)
- [ ] Sentry for errors (Phase 2)
- [ ] Posthog for analytics (Phase 2)

## Data

- [ ] Automated backups (Postgres)
- [ ] Migration run in deploy pipeline
- [ ] No destructive migrations without plan
