const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");
const app = require("../app");

describe("Experiment 10 API tests", () => {
  it("GET / returns student metadata", async () => {
    const res = await request(app).get("/");
    assert.equal(res.status, 200);
    assert.equal(res.body.experiment, "10");
    assert.equal(res.body.rollNo, "2025B03110158");
  });

  it("GET /api/tasks returns task list", async () => {
    const res = await request(app).get("/api/tasks");
    assert.equal(res.status, 200);
    assert.ok(Array.isArray(res.body));
  });

  it("POST /api/tasks rejects missing title with 400", async () => {
    const res = await request(app).post("/api/tasks").send({});
    assert.equal(res.status, 400);
  });

  it("POST /api/tasks creates a task with 201", async () => {
    const res = await request(app)
      .post("/api/tasks")
      .send({ title: "Push Experiment 10" });
    assert.equal(res.status, 201);
    assert.equal(res.body.title, "Push Experiment 10");
  });
});