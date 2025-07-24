import supertest from "supertest";
import app from "../../app";

const request = supertest(app);

describe("Email API", () => {
  it("should send email successfully with valid payload", async () => {
    const payload = {
      to: "007raunakbatham@gmail.com",
      subject: "Hello from Jasmine test!",
      html: "Hello from Jasmine test!",
    };
    const response = await request.post("/email").send(payload);
    expect(response.status).toBe(200);
    expect(response.body.message).toBe("Email sent successfully.");
  });

  it("should return error if required fields are missing", async () => {
    const payload = {
      to: "007raunakbatham@gmail.com",
      subject: "Hello from Jasmine test!",
      html: "Hello from Jasmine test!",
    };
    const response = await request.post("/email").send(payload);
    expect(response.status).toBe(400);
    expect(response.body.error).toBe(
      "Missing required fields: to, subject, and html are required."
    );
  });
});
