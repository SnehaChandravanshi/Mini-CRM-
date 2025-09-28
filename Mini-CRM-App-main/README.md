Mini CRM (MERN)

Overview
- Backend: Node.js + Express.js + MongoDB (Mongoose)
- Frontend: React (Vite) + React Router + Zustand
- Auth: JWT
- Validation: Joi
- Tests: Jest + Supertest + mongodb-memory-server

Prerequisites
- Node.js 18+
- npm 9+
- MongoDB (local) or MongoDB Atlas

Project Structure
- backend/ → API server
- frontend/ → React app

Backend Setup
1) Configure environment
- Copy `backend/.env.example` to `backend/.env` and adjust as needed:
  - PORT=4000
  - MONGO_URI=mongodb://localhost:27017/mini_crm
  - JWT_SECRET=your-secret

2) Install and run
- cd backend
- npm install
- npm run dev

3) Run tests
- cd backend
- npm test

API Base URL
- http://localhost:4000/api

Frontend Setup
1) Configure environment
- Copy `frontend/.env.example` to `frontend/.env.local` and adjust:
  - VITE_API_URL=http://localhost:4000/api

2) Install and run
- cd frontend
- npm install
- npm run dev
- Open the shown local URL in your browser

Features
- Users can register and login
- Authenticated users can manage customers
- Each customer can have multiple leads
- Leads have: title, description, status (New, Contacted, Converted, Lost), value, createdAt
- Search + pagination on customers list
- Reporting dashboard with charts (leads by status and total value)
- RBAC: Only admin can update/delete customers and leads

RBAC / Admin User
- Registration accepts an optional `role` field (`admin` | `user`). The provided frontend form creates `user` by default.
- To make an admin quickly:
  - Using Mongo shell/Atlas, set any user's `role` to `admin` in the `users` collection, or
  - Temporarily extend the register form to include a Role select.

Key Endpoints
- POST /api/auth/register
- POST /api/auth/login
- POST /api/customers
- GET /api/customers?search=&page=&limit=
- GET /api/customers/:id
- PUT /api/customers/:id (admin only)
- DELETE /api/customers/:id (admin only)
- POST /api/leads/:customerId/leads
- GET /api/leads/:customerId/leads?status=
- GET /api/leads/lead/:leadId
- PUT /api/leads/lead/:leadId (admin only)
- DELETE /api/leads/lead/:leadId (admin only)
- GET /api/reports/summary

Notes
- Tests use an in-memory MongoDB; no local DB needed for running tests.
- Frontend uses a simple, clean UI with Inter font, cards, and basic responsive layout.


