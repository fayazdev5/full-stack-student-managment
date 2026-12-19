# Student Management System

Full-stack CRUD application with search, filtering, and pagination.

- **Frontend:** React 18 + Vite
- **Backend:** Node.js + Express.js
- **Database:** MySQL 8

## 1. Database setup

```bash
mysql -u root -p < backend/schema.sql
```

This creates the `student_management` database, the `students` table, and sample data.

## 2. Backend

```bash
cd backend
cp .env.example .env      # set DB_USER / DB_PASSWORD
npm install
npm run dev               # API on http://localhost:5000
```

### API endpoints

| Method | Endpoint                | Description                                              |
|--------|-------------------------|----------------------------------------------------------|
| GET    | /api/students           | List students. Query: `search`, `course`, `status`, `page`, `limit` |
| GET    | /api/students/:id       | Get one student                                          |
| POST   | /api/students           | Create a student                                         |
| PUT    | /api/students/:id       | Update a student                                         |
| DELETE | /api/students/:id       | Delete a student                                         |
| GET    | /api/health             | Health check (includes DB connectivity)                  |

## 3. Frontend

```bash
cd frontend
npm install
npm run dev               # UI on http://localhost:5173 (proxies /api to :5000)
```

## 4. Production build

```bash
cd frontend && npm run build
```

The backend can serve `frontend/dist` in production; see `NODE_ENV=production` handling in `backend/server.js`.

## Deployment notes

- Backend: Render, Railway, or any Node host. Set the `DB_*` environment variables.
- Database: PlanetScale, Railway MySQL, or AWS RDS.
- Frontend: Vercel or Netlify. Set `VITE_API_URL` if the API is on a different domain (see `src/api.js`).
