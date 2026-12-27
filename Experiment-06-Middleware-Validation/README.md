# Experiment 06: Middleware, Validation & Error Handling

- **Aim:** Implement timing middleware, header authentication (`x-lab-key`), payload validation, 404 handling, and centralized error middleware.
- **Run:** `cd Experiment-06-Middleware-Validation && npm install && npm start`
- **Verify:** Test `GET http://localhost:3000/`, `GET /submissions` with `x-lab-key: fsd-25va351`, and `POST /submissions` in Postman, then stop with `Ctrl + C`.