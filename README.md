# Full-Stack Attendance System

A modern, robust Attendance System built with Node.js, Express, React, PostgreSQL, and Sequelize ORM.

## Project Structure
- `backend/`: Node.js Express server with Sequelize ORM.
- `frontend/`: React single-page application built with Vite and Tailwind CSS.
- `database_schema.sql`: Raw PostgreSQL schema dump for reference.

## Feature Set
- **Authentication**: JWT-based auth with strict 15-minute inactivity termination.
- **Attendance**: Daily check-in/check-out tracking. Strict one active check-in per day per user constraint enforced at the database level.
- **Timesheet**: Tabular tracking of total working hours per day.
- **Leave Management**: Platform to apply for leaves and view history & statuses.

## Setup Instructions

### 1. Database Configuration
Make sure you have PostgreSQL running locally. Before starting, create a database named `attendance_db` in `psql` or pgAdmin:
```sql
CREATE DATABASE attendance_db;
```

Update your PostgreSQL credentials inside `backend/config/config.json` if they differ from the defaults (username: `postgres`, password: `password`).

### 2. Backend Setup
Open a terminal in the project root:
```bash
cd backend
npm install
```

**Run Database Migrations:**
Ensure your PostgreSQL server is active, then execute:
```bash
npx sequelize-cli db:migrate
```

**Start the Server:**
```bash
npm run dev
# OR
node server.js
```
The backend will run on `http://localhost:5000`.

### 3. Frontend Setup
Open a new terminal window:
```bash
cd frontend
npm install
npm run dev
```
The frontend will start locally on `http://localhost:5173`.

## Environment Variables
Included in `backend/.env`:
- `PORT=5000`
- `JWT_SECRET=super_secret_attendance_key_15min`
- `JWT_EXPIRES_IN=15m`

## API Endpoints Overview
- `POST /api/auth/register` - Create user
- `POST /api/auth/login` - Authenticate user
- `POST /api/auth/refresh` - Refresh active session (Inactivity rules handled on React wrapper automatically)
- `POST /api/attendance/check-in`
- `POST /api/attendance/check-out` 
- `GET /api/attendance/timesheet`
- `POST /api/leave/apply`
- `GET /api/leave`
