# Clinic Booking API

Backend for a clinic appointment system: doctors register working shifts, patients book appointments inside those shifts, and everyone gets email notifications. The focus is on keeping bookings consistent when many requests hit the same shift at once.

## Features

- **Auth and RBAC**: JWT access + refresh tokens, roles (admin, doctor, patient) and fine-grained permissions stored in the database, checked by a permission guard. New permissions are granted to the admin role automatically.
- **Doctor shifts**: create, update and cancel shifts with overlap checks per doctor.
- **Appointments**: book, confirm, cancel (with a reason) and add notes; status flow `pending → confirmed / cancelled`.
- **Concurrency control**: booking and shift registration run in `SERIALIZABLE` transactions so two patients cannot take the last slot of a shift, and a doctor cannot register overlapping shifts. Cancellation uses `REPEATABLE READ`; read-only queries use `READ COMMITTED`.
- **Notifications**: emails for new, updated, confirmed and cancelled appointments, rendered from Handlebars templates and sent through a **Bull queue on Redis** so requests are not blocked by SMTP.
- **Reminders**: a cron job runs every 30 minutes and emails patients about upcoming appointments.
- **Specializations and statistics**: appointments by status and by specialty, doctor patient counts.
- **Database migrations and seeding** (TypeORM): roles, permissions, shifts and sample users.

More detail (in Vietnamese): [docs/system-documentation.md](docs/system-documentation.md)

## Tech stack

NestJS · TypeScript · PostgreSQL · TypeORM · Redis · Bull · Passport JWT · Nodemailer + Handlebars · @nestjs/schedule · Jest

## Project structure

```
src/
├─ common/
│  ├─ auth/        login, refresh
│  ├─ guards/      permission guard
│  ├─ base/        generic base controller / service
│  ├─ database/    data source, base entity, seeders
│  └─ templates/   email templates
├─ migrations/
└─ modules/
   ├─ appointments/
   ├─ doctor-shifts/
   ├─ shifts/
   ├─ specializations/
   ├─ users/  roles/  permissions/
   ├─ mails/       Bull processor
   └─ cron/        appointment reminders
```

## Getting started

Requirements: Node.js 20+, PostgreSQL, Redis and an SMTP account.

```bash
npm install
cp .env.example .env    # fill in the values
npm run migration:run
npm run seed
npm run start:dev
```

The API runs on `http://localhost:3000`.

## Scripts

| Command | Description |
|---|---|
| `npm run start:dev` | Start in watch mode |
| `npm run migration:generate` / `migration:run` / `migration:revert` | TypeORM migrations |
| `npm run seed` | Seed roles, permissions, shifts and users |
| `npm test` / `npm run test:e2e` | Unit / end-to-end tests |
