import supertest from "supertest";
import app from "../../app";

const request = supertest(app);

describe("SMS API", () => {
  it("should send SMS successfully with valid payload", async () => {
    const payload = {
      to: "+1234567890",
      from: "+0987654321",
      body: "Hello from Jasmine test!",
    };
    const response = await request.post("/sms").send(payload);
    expect(response.status).toBe(200);
    expect(response.body.message).toBe("SMS sent successfully.");
  });

  it("should return error if required fields are missing", async () => {
    const payload = {
      to: "+1234567890",
      // from is missing
      body: "Missing from field!",
    };
    const response = await request.post("/sms").send(payload);
    expect(response.status).toBe(400);
    expect(response.body.error).toBe(
      "Missing required fields: to, from, and body are required."
    );
  });
});
