import { Request, Response, NextFunction } from "express";
import axios from "axios";
import "dotenv/config";

const USERS_SERVICE_URL = process.env.USERS_SERVICE_URL;

export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const authHeader = req.headers["authorization"];
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }
  const token = authHeader.split(" ")[1];
  try {
    const response = await axios.post(
      `${USERS_SERVICE_URL}/auth/verify`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    // @ts-ignore
    req.user = response.data.user;
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
};
