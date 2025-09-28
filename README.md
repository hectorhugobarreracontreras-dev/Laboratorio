# Restaurante – Órdenes (con contraseña)
- Backend: Node/Express + JWT
- DB: PostgreSQL
- Frontend: HTML/CSS/JS puro
- Login por **email + contraseña** (bcrypt).

## Local
1) Ejecuta `sql/init.sql` en tu DB.
2) `cd backend && npm install && npm start`
3) Abre `http://localhost:10000`

## Render
- Root Directory: `backend`
- Build: `npm ci`
- Start: `npm start`
- ENV: `DATABASE_URL`, `JWT_SECRET`
- Health: `/health`

## Endpoints
- `POST /clientes/registrar` { nombre,email,telefono,password }
- `POST /clientes/login` { email,password }
- `POST /ordenes` (JWT)
- `GET /ordenes/:clienteId` (JWT)
- `PUT /ordenes/:id/estado` (JWT)
