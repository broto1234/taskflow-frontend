# TaskFlow – Frontend

TaskFlow is a full-stack task management application built with Next.js, React, TypeScript, and Tailwind CSS. It provides secure authentication, role-based dashboards, and real-time task synchronization.

Users can organize and track their personal tasks, while administrators can manage users, assign roles, and monitor application statistics through a dedicated admin dashboard.

## Live Demo

- **Live Application:** https://taskflow-satyobroto.vercel.app
- **Backend API:** https://taskflow-api-c3hg.onrender.com
- **API Documentation (Swagger):** https://taskflow-api-c3hg.onrender.com/api-docs/

## Demo Login Credentials

Click the **"One-Click Recruiter Demo Login"** button on the login page, or use the demo account:

| Field | Credentials |
|---|---|
| **Email** | `demo@taskflow.dev` |
| **Password** | `DemoUser123` |

> **Note:** The backend API is hosted on a free tier and may take 30–50 seconds to wake up on the first request.

## Features

### Authentication & Authorization
- User registration and login
- JWT-based authentication
- Role-based access control (USER and ADMIN)
- Automatic role-based dashboard redirection
- Protected frontend routes
- Logout functionality

### User Dashboard
- Create, view, edit, and delete tasks
- Update task status
- Search tasks by title or description
- Filter tasks by status
- Sort tasks
- Paginated task lists
- Task statistics and progress overview
- Responsive dashboard interface

### Admin Dashboard
- Dedicated administrator dashboard
- User and task statistics
- User management table
- Promote users to administrators
- Demote administrators to regular users
- Protection against unauthorized role changes

### Real-Time Updates
- WebSocket-based communication using `ws`
- JWT authentication for WebSocket connections
- Real-time task creation, update, and deletion notifications
- User-specific event broadcasting
- Automatic reconnection
- Dashboard synchronization across multiple browser tabs

### User Experience
- Toast notifications using Sonner
- Loading indicators
- Empty states
- Responsive layouts for mobile, tablet, and desktop
- Component-based frontend architecture

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | React framework |
| React | User interface |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| REST API | Backend communication |
| WebSockets (`ws`) | Real-time communication |
| JWT | Authentication |
| Sonner | Toast notifications |
| jwt-decode | JWT payload decoding |

## Screenshots

### Homepage

![TaskFlow Homepage](screenshots/homepage.png)

## Project Structure

```text
frontend/
├── app/
│   ├── admin/
│   ├── dashboard/
│   ├── login/
│   ├── register/
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── admin/
│   └── dashboard/
├── src/
│   ├── lib/
│   │   ├── api.ts
│   │   └── websocket.ts
│   └── types/
├── public/
├── .env.local
├── package.json
└── README.md
```

## Getting Started

Follow these instructions to run the frontend application locally.

### Prerequisites

- Node.js
- npm
- Running TaskFlow backend API

### 1. Clone the repository

```bash
git clone https://github.com/broto1234/taskflow-frontend.git

cd taskflow-frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the frontend root directory.

For the production backend:

```env
NEXT_PUBLIC_API_URL=https://taskflow-api-c3hg.onrender.com
```

For local backend development:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

The frontend uses this variable for REST API requests and derives the corresponding WebSocket URL automatically.

- HTTP API: `http://localhost:5000`
- WebSocket: `ws://localhost:5000`
- Production WebSocket: `wss://taskflow-api-c3hg.onrender.com`

Never commit private credentials or environment secrets to GitHub.

### 4. Start the development server

```bash
npm run dev
```

Open your browser:

http://localhost:3000

## Authentication

TaskFlow uses JWT-based authentication.

- Users register and log in using their credentials.
- The backend issues a signed JWT containing the user's ID and role.
- The frontend stores the token in browser session storage.
- Authenticated API requests include the token in the Authorization header.
- WebSocket connections authenticate using the JWT.
- Backend middleware enforces authentication and role-based authorization.

## Real-Time Communication

TaskFlow uses WebSockets to keep connected dashboards synchronized.

When a user creates, updates, or deletes a task:

1. The backend performs the operation through the REST API.
2. The database is updated.
3. The backend broadcasts a user-specific WebSocket event.
4. Connected clients receive the event.
5. The frontend fetches the latest task data and updates the dashboard.

PostgreSQL remains the source of truth, while WebSockets provide real-time notifications.

## Backend Integration

The frontend communicates with the TaskFlow REST API for authentication, task management, statistics, and user administration.

**Backend Repository:** https://github.com/broto1234/taskflow-api

**Production API Endpoints:**

- **Base URL:** https://taskflow-api-c3hg.onrender.com
- **API Documentation:** https://taskflow-api-c3hg.onrender.com/api-docs/
- **Health Check:** https://taskflow-api-c3hg.onrender.com/health

For backend setup and configuration, refer to the backend repository.

## Architecture

For detailed information about system architecture, production deployment, and local development, see [ARCHITECTURE.md](./ARCHITECTURE.md).

## Deployment & Infrastructure

| Component | Technology / Platform |
|---|---|
| Frontend Hosting | Vercel |
| Backend Hosting | Render |
| Database | PostgreSQL |
| Database Hosting (Current) | Neon |
| Database Hosting (Previous) | Render PostgreSQL |
| Caching | Redis |
| Real-Time Communication | WebSockets |

**Database Infrastructure:**

- Initially used PostgreSQL hosted on Render.
- Migrated to Neon PostgreSQL for free-tier database hosting.
- PostgreSQL remains the primary relational database.

## Author

**Satyobroto Talukder** — Full-Stack Developer

[Portfolio](https://satyobroto-portfolio.vercel.app/) • [GitHub](https://github.com/broto1234) • [LinkedIn](https://linkedin.com)