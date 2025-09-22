# Secure Task Management System (NX-style Monorepo)

This repository implements the assessment requirements: backend (NestJS + TypeORM + SQLite/Postgres), Angular dashboard, shared libraries, JWT auth, RBAC, org-subtree scoping, and tests.  
Generated: 2025-09-19

## Quick Start

### 1) Install
```bash
npm i
npm run postinstall
```

### 2) Backend
```bash
cp apps/api/.env.example apps/api/.env
npm run start:api
# API on http://localhost:3333
# Seeded users:
# - owner@demo.io / pass123
# - admin@demo.io / pass123
# - viewer@demo.io / pass123
```

### 3) Frontend
```bash
npm run start:dashboard
# Dashboard on http://localhost:4200
```

## Architecture
- `apps/api` – NestJS backend (JWT, RBAC, audit log, endpoints)
- `apps/dashboard` – Angular standalone app (login + task board)
- `libs/data` – Shared DTOs & enums
- `libs/auth` – RBAC decorators & guards

## Endpoints
- `POST /auth/login` – returns `{ accessToken }`
- `GET /tasks` – list scoped tasks
- `POST /tasks` – (ADMIN/OWNER) create
- `PUT /tasks/:id` – (ADMIN/OWNER) update
- `DELETE /tasks/:id` – (ADMIN/OWNER) delete
- `GET /audit-log` – (ADMIN/OWNER via inheritance) stub list

## Tests
- Sample unit test for role inheritance.

## Notes
- DB defaults to SQLite for fast setup. Switch to Postgres via `.env`.
- Org scoping is enforced via `orgPath` prefix lookups.
- Audit logs are stubbed to console/file for time; easily swappable to DB.

## Future Work
- Refresh tokens + revocation list, CSRF (cookie mode)
- Rich audit log store/table + pagination
- Drag & Drop ordering + batch APIs
- Charts and dark mode in UI
