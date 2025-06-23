import supertest from "supertest";
import app from "../../app";
import { connectDatabase, runMigrations } from "../../utils/database";
import User from "../../models/user.model";

const request = supertest(app);

describe("Users Login API", () => {
  let token: string;

  beforeEach(async () => {
    const sequelize = await connectDatabase();
    await runMigrations(sequelize);
    await sequelize.getQueryInterface().bulkDelete('users', {});
    // Create a test user for login
    await request.post("/").send({
      username: `TestUser${Date.now()}`,
      email: `testuser${Date.now()}@example.com`,
      password: "testpass123",
      role: "user",
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  });

  it("should login with valid credentials and return a token", async () => {
    const email = `testuser${Date.now()}@example.com`;
    await request.post("/").send({
      username: `TestUser${Date.now()}`,
      email,
      password: "testpass123",
      role: "user",
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    const response = await request.post("/login").send({
      email,
      password: "testpass123",
    });
    expect(response.status).toBe(200);
    token = response.body.token;
  });

  it("should verify /me endpoint with valid token", async () => {
    const email = `testuser${Date.now()}@example.com`;
    await request.post("/").send({
      username: `TestUser${Date.now()}`,
      email,
      password: "testpass123",
      role: "user",
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    const loginRes = await request.post("/login").send({
      email,
      password: "testpass123",
    });
    token = loginRes.body.token;
    const response = await request
      .get("/me")
      .set("Authorization", `Bearer ${token}`);
    expect(response.status).toBe(200);
    expect(response.body.email).toBe(email);
  });

  it("should logout successfully", async () => {
    const email = `testuser${Date.now()}@example.com`;
    await request.post("/").send({
      username: `TestUser${Date.now()}`,
      email,
      password: "testpass123",
      role: "user",
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    const loginRes = await request.post("/login").send({
      email,
      password: "testpass123",
    });
    token = loginRes.body.token;
    const response = await request
      .post("/logout")
      .set("Authorization", `Bearer ${token}`);
    expect(response.status).toBe(200);
  });
});