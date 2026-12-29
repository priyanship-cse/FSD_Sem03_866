# GOVT TRACK Architecture

- `client/`: React + TypeScript + Vite SPA communicating with `/api/*` via Axios with JWT bearer authentication.
- `server/`: Express + TypeScript REST API with role-based access control (`CITIZEN`, `ADMIN`), Zod request validation, Multer file uploads, and Prisma ORM.
- `server/prisma/schema.prisma`: PostgreSQL schema covering Users, Roles, Departments, Schemes, Jobs, Services, Applications, Complaints, Documents, Notifications, Announcements, and AuditLogs.
