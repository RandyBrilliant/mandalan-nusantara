# Local development

## 1. Environment

```bash
cp .env.example .env
```

## 2. Infrastructure

```bash
docker compose up -d
```

Services: Postgres `5432`, Redis `6379`, Mailhog SMTP `1025` / UI `8025`.

## 3. Install & generate Prisma client

```bash
pnpm install
pnpm db:generate
```

## 4. Migrate (Phase 1+)

```bash
pnpm --filter @mandalan/database prisma:migrate:dev
pnpm --filter @mandalan/database prisma:seed
```

## 5. Run apps

```bash
pnpm dev
```

| App | URL |
|-----|-----|
| Web | http://localhost:3000 |
| API | http://localhost:3001 |

## Troubleshooting

- **Port in use:** Change `API_PORT` or web port in `apps/web/package.json`
- **Prisma client missing:** Run `pnpm db:generate`
