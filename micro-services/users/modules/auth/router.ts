import express from "express";
import { verify } from "./module";
import { authenticate } from "../../utils/auth-app";

const router = express.Router();

router.post("/verify", authenticate, verify);

export default router;
