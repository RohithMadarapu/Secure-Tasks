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

## Data Model Explanation

## Organization

| Column      | Type                         | Details                              |
| ----------- | ---------------------------- | ------------------------------------ |
| id          | UUID (PK)                    | primary key                          |
| name        | text                         | unique within parent                 |
| parent\_id  | UUID (FK → organizations.id) | nullable, supports hierarchy         |
| org\_path   | text                         | hierarchical path like `/root/child` |
| created\_at | timestamp                    | auto                                 |
| updated\_at | timestamp                    | auto                                 |


## users

| Column         | Type                         | Details                    |
| -------------- | ---------------------------- | -------------------------- |
| id             | UUID (PK)                    | primary key                |
| email          | text                         | unique                     |
| password\_hash | text                         | hashed password            |
| org\_id        | UUID (FK → organizations.id) | belongs to an organization |
| role           | enum (OWNER, ADMIN, VIEWER)  | RBAC roles                 |
| is\_active     | boolean                      | default true               |
| created\_at    | timestamp                    | auto                       |
| updated\_at    | timestamp                    | auto                       |

## tasks 

| Column      | Type                         | Details                              |
| ----------- | ---------------------------- | ------------------------------------ |
| id          | UUID (PK)                    | primary key                          |
| org\_id     | UUID (FK → organizations.id) | organization scope                   |
| owner\_id   | UUID (FK → users.id)         | task creator/owner                   |
| title       | text                         | task title                           |
| description | text                         | optional                             |
| status      | enum (TODO, DOING, DONE)     | workflow status                      |
| position    | int                          | used for ordering inside board lanes |
| created\_at | timestamp                    | auto                                 |
| updated\_at | timestamp                    | auto                                 |

ERD Diagram: https://drive.google.com/file/d/1NoVj4tmq8gQ4mefeOsWxcZY_SrcDbfXX/view?usp=sharing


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
