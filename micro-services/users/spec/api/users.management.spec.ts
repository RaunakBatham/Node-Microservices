import supertest from "supertest";
import app from "../../app";
import { connectDatabase, runMigrations } from "../../utils/database";

const request = supertest(app);

describe("Users Management API", () => {
  let testUserId: string;
  beforeAll(async () => {
    const sequelize = await connectDatabase();
    await runMigrations(sequelize);
    // Truncate Users table to avoid unique constraint errors and ensure clean state
    await sequelize.getQueryInterface().bulkDelete('users', {});
    const response = await request.post("/").send({
      username: "Raunak Batham",
      email: "raunakbatham@gmail.com",
      password: "abcd1234",
      role: "admin",
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    expect(response.status).toBe(201);
    testUserId = response.body.id;
  });

  beforeEach(async () => {
    const sequelize = await connectDatabase();
    await runMigrations(sequelize);
    await sequelize.getQueryInterface().bulkDelete('users', {});
  });

  it("should create a new user", async () => {
    const uniqueEmail = `admin${Date.now()}@gmail.com`;
    const response = await request.post("/").send({
      username: "Admin",
      email: uniqueEmail,
      password: "admin123",
      role: "admin",
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    expect(response.status).toBe(201);
    expect(response.body.username).toBe("Admin");
    expect(response.body.email).toBe(uniqueEmail);
    expect(response.body.role).toBe("admin");
    expect(response.body.isActive).toBe(true);
  });

  it("should get all users", async () => {
    const uniqueEmail = `user${Date.now()}@gmail.com`;
    await request.post("/").send({
      username: "Raunak Batham",
      email: uniqueEmail,
      password: "abcd1234",
      role: "admin",
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    const response = await request.get("/");
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    const user = response.body.find((u: any) => u.email === uniqueEmail);
    expect(user.username).toBe("Raunak Batham");
    expect(user.email).toBe(uniqueEmail);
    expect(user.role).toBe("admin");
    expect(user.isActive).toBe(true);
  });

  it("should get user by ID", async () => {
    const uniqueEmail = `user${Date.now()}@gmail.com`;
    const createRes = await request.post("/").send({
      username: "Raunak Batham",
      email: uniqueEmail,
      password: "abcd1234",
      role: "admin",
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    const userId = createRes.body.id;
    const response = await request.get(`/${userId}`);
    expect(response.status).toBe(200);
    expect(response.body.id).toBe(userId);
    expect(response.body.username).toBe("Raunak Batham");
    expect(response.body.email).toBe(uniqueEmail);
    expect(response.body.role).toBe("admin");
    expect(response.body.isActive).toBe(true);
  });

  it("should update a user", async () => {
    const uniqueEmail = `admin${Date.now()}@gmail.com`;
    const response1 = await request.post("/").send({
      username: "Admin",
      email: uniqueEmail,
      password: "admin123",
      role: "admin",
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    expect(response1.status).toBe(201);

    const response2 = await request.put(`/${response1.body.id}`).send({
      username: "Admin Updated",
    });
    expect(response2.status).toBe(200);
    expect(response2.body.username).toBe("Admin Updated");
  });

  it("should delete a user", async () => {
    const uniqueEmail = `admin${Date.now()}@gmail.com`;
    const response1 = await request.post("/").send({
      username: "Admin",
      email: uniqueEmail,
      password: "admin123",
      role: "admin",
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    expect(response1.status).toBe(201);

    const response2 = await request.put(`/${response1.body.id}`).send({
      isActive: false,
    });
    expect(response2.status).toBe(200);
    expect(response2.body.isActive).toBe(false);
  });
});
