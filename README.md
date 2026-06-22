# PayFlow

A modern, secure payment gateway wrapper built for the Asian market, integrating with Chip In Asia. This project handles user authentication, transaction management, and payment routing.

## Tech Stack

- **Framework:** Next.js 15 (App Router) with TypeScript
- **Database:** PostgreSQL (Neon) with Prisma ORM v6
- **Authentication:** NextAuth.js (Auth.js) with email/password credentials
- **Styling:** Tailwind CSS + shadcn/ui components
- **Payment Provider:** Chip In Asia (Phase 2+)

## Current Features

- User Registration (email & password)
- User Login with session management (JWT)
- Protected routes (Dashboard)
- PostgreSQL database with User & Transaction models
- Modern UI components (shadcn/ui)

## Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/lilhalzy/payflow.git
cd payflow
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set-up enviroment variables
```bash
cp .env.example .env
```
* `DATABASE_URL` (PostgreSQL connection string)
* `NEXTAUTH_SECRET` (run `openssl rand -base64 32` to generate one)
* `NEXTAUTH_URL` (http://localhost:3000 for development)

### 4. Set-up the database
Run Prisma migrations to create your database tables:
```bash
npx prisma migrate dev --name init
```

### 5. Start the development
```bash
npm run dev
```