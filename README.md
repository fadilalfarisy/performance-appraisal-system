# Performance Appraisal

This repository contains a full-stack Performance Appraisal application with a Node.js + TypeScript backend and a React + Vite frontend.

## Requirements

- Node.js 18+ (LTS recommended)
- npm 9+ or yarn
- Docker & docker-compose (optional, for running with containers)
- MySQL (if running backend without Docker)
- Git

## Repository layout

- `backend/` — Node.js + TypeScript API
- `frontend/` — React + TypeScript (Vite)
- `docker-compose.yml` — optional compose for running services

---

## Quick start (local, without Docker)

1. Clone repo and open project root:

```bash
git clone <repo-url>
cd performance-appraisal
```

2. Backend setup

- Copy environment file template and edit values for your database and JWT secrets.

```bash
cd backend
cp .env.example .env
# edit .env to set DATABASE_URL, JWT_SECRET, PORT, etc.
```

- Install dependencies and build:

```bash
npm install
npm run dev
```

- Run database migrations/seeding with uncomment custom script on `index.ts` file.

```bash
    // await initDB();
    // await iniUser();
    // await initEmployee();
    // await initContract();
    // await initCriteria();
    // await initPerformance();
```

3. Frontend setup

```bash
cd ../frontend
cp .env.example .env
# edit .env (VITE_BACKEND_URL or similar)
npm install
npm run dev
```

Open the frontend URL shown by Vite (usually `http://localhost:5173`) and the backend API at the backend port (e.g., `http://localhost:3000`).

---

## Quick start (Docker)

If you prefer containers, docker-compose is provided. From project root:

```bash
docker-compose up --build
```

This will build and run the backend, frontend, and a database service. Check `docker-compose.yml` to confirm service names and ports.

---

## Screenshoot interface

1. Login page

![Login](<Screenshot (124).png>)

2. Dashboard page

![Dashboard](<Screenshot (123).png>)

3. Initiate page (access with role `HUMAN RESOURCE`)

`Assessment` > `Human Resource` > `Create`

![Initiate report](<Screenshot (126).png>)

4. Initiate page (access with role `HEAD DEPARTMENT`)

`Assessment` > `Head Department `> `Edit`

![Assessment](<Screenshot (127).png>)

1. Report summary (access with role `HUMAN RESOURCE`, `HEAD DEPARTMENT`, `GENERAL MANAGER`, `PRODUCTION MANAGER`)

`Report` > `Download`

![Report summary](<Screenshot (125).png>)
