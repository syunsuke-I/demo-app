# Demo App

## Tech Stack

### Frontend

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-Rolldown-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white)
![TanStack Query](https://img.shields.io/badge/TanStack_Query-5-FF4154?logo=reactquery&logoColor=white)
![Clerk](https://img.shields.io/badge/Clerk-Auth-6C47FF?logo=clerk&logoColor=white)

### Backend

![Hono](https://img.shields.io/badge/Hono-4-E36002?logo=hono&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)

## Setup

### Prerequisites

- Node.js
- PostgreSQL

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd demo-app

# Install frontend dependencies
cd front
npm install

# Install backend dependencies
cd ../api
npm install
```

### Environment Variables

Create `.env` file in `api/` directory:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/dbname"
```

Create `.env.local` file in `front/` directory:

```env
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
VITE_API_URL=http://localhost:3000
```

### Database Setup

```bash
cd api
npx prisma generate
npx prisma db push
```

## Running the App

### Development

```bash
# Terminal 1 - Backend
cd api
npm run dev

# Terminal 2 - Frontend
cd front
npm run dev
```

### Production Build

```bash
# Build frontend
cd front
npm run build

# Build backend
cd ../api
npm run build
npm start
```
