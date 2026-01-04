import express, { NextFunction, Request, Response } from "express";
import swaggerUi from "swagger-ui-express";
import swaggerDocument from "./swagger.json";
import morgan from "morgan";
import usersRouter from "./modules/users/router";
import loginRouter from "./modules/login/router";
import authRouter from "./modules/auth/router";
import cors from "cors";
import rateLimit from "express-rate-limit";

// Initialize the Express application
const app = express();

// Create a rate limiter
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: "Too many requests from this IP, please try again after 15 minutes.",
});

// Apply the rate limiter to all requests
app.use(limiter);

// Middleware to Log requests
app.use(morgan("combined"));

// Middleware to parse JSON bodies and URL-encoded bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middleware to handle CORS (Cross-Origin Resource Sharing)
app.use(cors());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use("/login", loginRouter);
app.use("/users", usersRouter);
app.use("/auth", authRouter);

// Catch-all route for undefined routes
app.use((req: Request, res: Response, next: NextFunction) => {
  res.status(404).send("Sorry can't find that!");
});

// Error handling middleware
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).send("Uh Oh! Something broke!");
});

export default app;
