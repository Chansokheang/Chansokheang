# Book Management System

A full-stack, modern Book Management System for cataloging personal/library collections, tracking lending, and surfacing analytics.

## Architecture overview
- **Frontend:** React + TypeScript (Vite) with TailwindCSS, React Query, and Zustand for UI state.
- **Backend:** Node.js + Express (TypeScript) with Prisma + SQLite.
- **Shared schemas:** Zod schemas in `/shared` reused by frontend and backend.

## Project structure
```
.
├── backend
│   ├── prisma
│   └── src
├── frontend
│   ├── src
│   └── public
└── shared
    └── schemas
```

## Setup

### 1) Backend
```bash
cd backend
cp .env.example .env
npm install
npm run prisma:generate
npm run prisma:migrate
npm run seed
npm run dev
```

### 2) Frontend
```bash
cd frontend
npm install
npm run dev
```

> The frontend expects the backend at `http://localhost:4000`. You can override with `VITE_API_URL`.

## API Overview
- `GET /api/books?query=&status=&category=&page=&limit=&sort=`
- `POST /api/books`
- `GET /api/books/:id`
- `PATCH /api/books/:id`
- `DELETE /api/books/:id`
- `GET /api/borrowers`
- `POST /api/borrowers`
- `POST /api/lending/borrow`
- `POST /api/lending/return`
- `GET /api/lending?active=true|false`

## Prisma migration
```bash
cd backend
npm run prisma:migrate
```

## Screenshots
- Dashboard: _add screenshot_
- Books: _add screenshot_
- Lending: _add screenshot_
