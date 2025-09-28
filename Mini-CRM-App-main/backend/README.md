Backend (Node.js + Express + MongoDB)

Environment
- Copy `.env.example` to `.env` and set:
  - PORT=4000
  - MONGO_URI=mongodb://localhost:27017/mini_crm
  - JWT_SECRET=your-secret

Run
- npm install
- npm run dev

Test
- npm test

Important Endpoints
- POST /api/auth/register
- POST /api/auth/login
- Customers CRUD (admin update/delete)
- Leads CRUD (admin update/delete)
- GET /api/reports/summary
