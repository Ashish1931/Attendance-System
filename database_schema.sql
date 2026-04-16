-- Ensure you are connected to the desired PostgreSQL database (e.g., attendance_db) before running this script.

-- Drops constraints/tables if they exist to allow clean recreation
DROP TABLE IF EXISTS "LeaveRequests" CASCADE;
DROP TABLE IF EXISTS "Attendances" CASCADE;
DROP TABLE IF EXISTS "Users" CASCADE;

-- Create Users table
CREATE TABLE "Users" (
    "id" SERIAL PRIMARY KEY,
    "username" VARCHAR(255) NOT NULL UNIQUE,
    "password" VARCHAR(255) NOT NULL,
    "role" VARCHAR(50) DEFAULT 'employee',
    "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create Attendances table
CREATE TABLE "Attendances" (
    "id" SERIAL PRIMARY KEY,
    "userId" INTEGER NOT NULL REFERENCES "Users" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    "date" DATE NOT NULL,
    "checkInTime" TIMESTAMP WITH TIME ZONE,
    "checkOutTime" TIMESTAMP WITH TIME ZONE,
    "totalHours" DECIMAL(5, 2),
    "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Constraint to enforce only one check-in per user per day
    CONSTRAINT unique_attendance_per_user_per_day UNIQUE ("userId", "date")
);

-- Create LeaveRequests table
CREATE TABLE "LeaveRequests" (
    "id" SERIAL PRIMARY KEY,
    "userId" INTEGER NOT NULL REFERENCES "Users" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    "startDate" DATE NOT NULL,
    "endDate" DATE NOT NULL,
    "leaveType" VARCHAR(100) NOT NULL,
    "reason" TEXT,
    "status" VARCHAR(50) DEFAULT 'Pending',
    "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
