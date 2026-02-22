# Release Checklist Tool

A comprehensive tool to manage release processes.

## Features
- View a list of all releases
- Create, update, and delete releases
- Track the checklist of release steps
- Pure and lightweight: React frontend, Express/Postgres backend.

## Requirements
- Node.js 18+
- PostgreSQL or Docker

## Setup & Running Locally

### Option 1: Using Docker (Easy)
1. Ensure Docker Desktop is running.
2. In the root directory, run:
   ```bash
   docker-compose up -d --build
   ```
   This will start both the PostgreSQL database and the Express backend. The backend will be available at `http://localhost:3000`.

3. Now, open a new terminal and navigate to the frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   The frontend will be available at `http://localhost:5173`.

### Option 2: Running Manually
1. Make sure you have a PostgreSQL database running. Update `backend/.env` with your `DATABASE_URL` (or the default assumes `postgres://postgres:password@localhost:5432/releasecheck`).
2. Start the Backend:
   ```bash
   cd backend
   npm install
   npm run dev
   ```
3. Start the Frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

---

## Architecture & Schema

### Database Schema (PostgreSQL)

**Table: `releases`**
- `id` (UUID, Primary Key)
- `name` (VARCHAR, mandatory) - e.g., "Version 1.0.1"
- `release_date` (TIMESTAMP WITH TIME ZONE, mandatory)
- `additional_info` (TEXT, optional) - Comments or notes
- `completed_steps` (JSONB) - An array of integer indices (e.g. `[0, 1, 3]`), recording which predefined steps are completed.
- `createdAt` / `updatedAt` (TIMESTAMP WITH TIME ZONE) - Auto-managed by Sequelize.

_Note: The `status` property ("Planned", "Ongoing", "Done") is auto-computed by the API based on the length of `completed_steps` compared to the total number of defined steps (7 steps)._

### API Endpoints (REST)

Base URL: `http://localhost:3000/api`

- **`GET /releases`**
  Get all releases. Auto-calculates the status for each item based on `completed_steps`.

- **`GET /releases/:id`**
  Get details for a single release by UUID.

- **`POST /releases`**
  Create a new release. 
  **Body:**
  ```json
  {
    "name": "Version 1.0",
    "release_date": "2023-01-01",
    "additional_info": "Some comments"
  }
  ```

- **`PUT /releases/:id`**
  Update an existing release (used for both text alterations and step tracking).
  **Body:**
  ```json
  {
    "name": "Version 1.0.0",
    "release_date": "2023-01-01",
    "additional_info": "Some comments",
    "completed_steps": [0, 1]
  }
  ```

- **`DELETE /releases/:id`**
  Delete a release by ID.
