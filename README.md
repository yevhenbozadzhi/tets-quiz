# Quiz Builder

## Requirements

- Node.js `>= 20`
- npm `>= 10`

## Environment Variables

### Backend (`backend/.env`)

```env
DATABASE_URL="file:./dev.db"
PORT=3001
```

### Frontend (`frontend/.env`)

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api/quizzes
```

## Install Dependencies

```bash
cd backend
npm install

cd ../frontend
npm install
```

## Database Setup (Prisma)

```bash
cd backend
npx prisma generate
npx prisma migrate dev --name init
```

## Run Project

Open 2 terminals.

### Terminal 1 (backend)

```bash
cd backend
npm run dev
```

Backend URL: `http://localhost:3001`

### Terminal 2 (frontend)

```bash
cd frontend
npm run dev
```

Frontend URL: `http://localhost:3000`

## API Endpoints

Base URL: `http://localhost:3001/api/quizzes`

- `POST /api/quizzes`
- `GET /api/quizzes`
- `GET /api/quizzes/:id`
- `DELETE /api/quizzes/:id`
