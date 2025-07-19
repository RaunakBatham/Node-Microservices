import express from "express";
import { login, me, logout, googleRedirect, googleCallback } from "./module";
import { authenticate } from "../../utils/auth-app";

const router = express.Router();

router.post("/login", login);
router.get("/me", authenticate, me);
router.post("/logout", authenticate, logout);

router.get("/google", googleRedirect);
router.get("/google/callback", googleCallback);

export default router;
