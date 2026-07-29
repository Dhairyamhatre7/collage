# College Event Management System

A modern, production-ready College Event Management web application built with a premium, minimal, and responsive UI inspired by Apple, Linear, Notion, and Framer.

## Tech Stack
- **Frontend**: React (Vite), TypeScript, Tailwind CSS, Framer Motion, Zustand
- **Backend**: FastAPI (Python), SQLAlchemy, Alembic
- **Database**: SQLite (Development) / MySQL (Production ready via Docker Compose)
- **Authentication**: JWT & OAuth2

---

## 🚀 Quick Start Guide

Follow these steps to get the project up and running locally.

### 1. Backend Setup

The backend is built with Python 3 and FastAPI.

1. **Navigate to the root directory**:
   ```bash
   cd "CODE PLAYGROUND/collage"
   ```

2. **Create and activate a virtual environment**:
   ```bash
   python3 -m venv venv
   source venv/bin/activate
   ```

3. **Install dependencies**:
   ```bash
   pip install fastapi uvicorn sqlalchemy alembic passlib[bcrypt] python-jose[cryptography] python-multipart pydantic-settings boto3
   ```
   *(Alternatively, if a `requirements.txt` is present, run `pip install -r requirements.txt`)*

4. **Run Database Migrations**:
   This project uses SQLite for local development. We need to create the database tables.
   ```bash
   cd backend
   alembic upgrade head
   cd ..
   ```

5. **Start the FastAPI Server**:
   ```bash
   cd backend
   uvicorn app.main:app --reload --port 8000
   ```
   The backend API will be available at: http://localhost:8000
   API Documentation (Swagger UI): http://localhost:8000/docs

---

### 2. Frontend Setup

The frontend is built with React, Vite, and Tailwind CSS.

1. **Navigate to the frontend directory**:
   Open a **new terminal tab/window** and run:
   ```bash
   cd "CODE PLAYGROUND/collage/frontend"
   ```

2. **Install Node modules**:
   ```bash
   npm install
   ```

3. **Start the Development Server**:
   ```bash
   npm run dev
   ```
   The React application will be available at: http://localhost:5173

---

## 🗄️ Database Note

By default, the backend is configured to use a local `SQLite` database located at `backend/college_events.db`. 

If you wish to switch to **MySQL** (using the provided `docker-compose.yml`):
1. Ensure Docker is installed.
2. Run `docker compose up -d` in the root folder.
3. Update the `SQLALCHEMY_DATABASE_URI` in `backend/app/core/config.py` to point to the MySQL instance (`mysql+pymysql://event_user:event_password@localhost/college_events`).
4. Update `sqlalchemy.url` in `backend/alembic.ini` to the same URL.

---

## 📂 Project Structure

```
collage/
├── backend/                  # FastAPI Application
│   ├── alembic/              # Database migration scripts
│   ├── app/
│   │   ├── api/              # Route handlers (auth, users, events)
│   │   ├── core/             # Configuration & Security (JWT)
│   │   ├── models/           # SQLAlchemy DB Models
│   │   ├── schemas/          # Pydantic validation schemas
│   │   └── main.py           # FastAPI entrypoint
│   └── alembic.ini           # Alembic configuration
│
├── frontend/                 # React Application (Vite)
│   ├── src/
│   │   ├── components/       # Reusable UI components (Navbar, etc.)
│   │   ├── pages/            # Page components (Landing, Login, etc.)
│   │   ├── App.tsx           # Main React component & Router
│   │   ├── index.css         # Tailwind global styles
│   │   └── main.tsx          # React DOM entrypoint
│   ├── tailwind.config.js    # Tailwind theme configuration
│   └── package.json          # Node dependencies
│
└── docker-compose.yml        # Docker configuration for MySQL
```
