import supertest from "supertest";
import fs from "fs";
import path from "path";
import File from "../../models/file.model";
import TemporaryToken from "../../models/temporary-token.model";
import { sequelize } from "../../utils/database";
import "dotenv/config";

const auth = require("../../utils/auth");

const authSpy = jasmine.createSpy("authenticate").and.callFake((req, res, next) => {
  req.user = { id: "test-user" };
  next();
});

auth.authenticate = authSpy;

const app = require("../../app").default;

const request = supertest(app);

describe("Files API", () => {
  beforeAll(async () => {
    await sequelize.sync({ force: true });
  });

  afterAll(async () => {
    await sequelize.close();
    const uploadsDir = path.join(__dirname, "../../uploads");
    fs.readdirSync(uploadsDir).forEach((file) => {
      if (file !== ".gitkeep") {
        fs.unlinkSync(path.join(uploadsDir, file));
      }
    });
  });

  it("should upload a file", async () => {
    const filePath = path.join(__dirname, "test-file.txt");
    fs.writeFileSync(filePath, "This is a test file.");

    const response = await request
      .post("/files/upload")
      .attach("file", filePath);

    expect(response.status).toBe(201);
    expect(response.body.originalName).toBe("test-file.txt");

    fs.unlinkSync(filePath);
  });

  it("should get a temporary URL for a file", async () => {
    const file = await File.create({
      originalName: "test-file.txt",
      storedName: "test-file.txt",
      path: "uploads/test-file.txt",
      size: 22,
      userId: "test-user",
    });

    const response = await request.get(`/files/${file.id}`);

    expect(response.status).toBe(200);
    expect(response.body.url).toBeDefined();
  });

  it("should download a file with a valid token", async () => {
    const file = await File.create({
      originalName: "test-file.txt",
      storedName: "test-file.txt",
      path: "uploads/test-file.txt",
      size: 22,
      userId: "test-user",
    });

    const filePath = path.join(
      __dirname,
      "../../uploads",
      "test-file.txt"
    );
    fs.writeFileSync(filePath, "This is a test file.");

    const token = await TemporaryToken.create({
      token: "valid-token",
      fileId: file.id,
      expiresAt: new Date(Date.now() + 10 * 60 * 1000), // 10 minutes
    });

    const response = await request.get(
      `/files/${file.id}/download?token=${token.token}`
    );

    expect(response.status).toBe(200);
  });

  it("should not download a file with an invalid token", async () => {
    const response = await request.get(
      `/files/some-file-id/download?token=invalid-token`
    );
    expect(response.status).toBe(401);
  });

  it("should not download a file with an expired token", async () => {
    const file = await File.create({
      originalName: "test-file.txt",
      storedName: "test-file.txt",
      path: "uploads/test-file.txt",
      size: 22,
      userId: "test-user",
    });

    const token = await TemporaryToken.create({
      token: "expired-token",
      fileId: file.id,
      expiresAt: new Date(Date.now() - 1000), // 1 second ago
    });

    const response = await request.get(
      `/files/${file.id}/download?token=${token.token}`
    );

    expect(response.status).toBe(401);
  });
});