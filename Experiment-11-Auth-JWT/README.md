# Experiment 11: JWT Authentication & Protected Routes

- **Aim:** Issue signed JWT tokens on `POST /api/auth/login` and protect `GET /api/profile` with Bearer token middleware.
- **Run:** `cd Experiment-11-Auth-JWT && npm install && npm start`
- **Verify:** Login with `{"username":"tushar","rollNo":"2025B03110158"}` in Postman, pass `Authorization: Bearer <token>` to `GET /api/profile`, then stop with `Ctrl + C`.