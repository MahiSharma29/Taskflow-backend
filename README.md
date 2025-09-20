# TaskFlow - Backend (Ready-to-use)

A compact, production-ready **Node.js + Express + MongoDB** backend for project & task management.
Features:
- JWT authentication (signup/login)
- Role-based access (admin, manager, user)
- Projects & Tasks CRUD with assignments
- Real-time notifications via Socket.io (basic)
- Dockerfile + docker-compose for quick local setup
- Basic tests placeholder and env example

## Quick start (local)
1. Copy `.env.example` to `.env` and fill values.
2. `npm install`
3. `npm run dev` (requires MongoDB running locally or via docker-compose)

## Docker
`docker-compose up --build`

## Files included
- `src/` - application source
- `Dockerfile`, `docker-compose.yml`
- `.env.example`, `package.json`

