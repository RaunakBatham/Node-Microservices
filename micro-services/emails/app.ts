import express, { NextFunction, Request, Response } from "express";
import swaggerUi from "swagger-ui-express";
import swaggerDocument from "./swagger.json";
import morgan from "morgan";
import User from "./models/user.model";
import { createMessage } from "./integrations/twilio";

const app = express();

app.use(morgan("combined"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// TODO: Add Authentication with users service

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.post("/sms", async (req: Request, res: Response): Promise<void> => {
  const { to, from, body } = req.body;
  if (!to || !from || !body) {
    res.status(400).json({
      error: "Missing required fields: to, from, and body are required.",
    });
  }
  await createMessage(to, from, body);
  res.status(200).json({ message: "SMS sent successfully." });
});

// Error handling middleware
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).send("Uh Oh! Something broke!");
});

export default app;
