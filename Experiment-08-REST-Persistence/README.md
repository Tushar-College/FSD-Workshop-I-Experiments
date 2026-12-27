# Experiment 08: Modular Express Router & JSON Persistence

- **Aim:** Split API endpoints into an Express Router module and persist changes to `data/notes.json` using `fs.promises`.
- **Run:** `cd Experiment-08-REST-Persistence && npm install && npm start`
- **Verify:** Test `GET http://localhost:3000/api/notes` and `POST /api/notes` in Postman or browser, confirm `data/notes.json` updates, then stop with `Ctrl + C`.