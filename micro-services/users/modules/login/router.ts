import express from "express";
import { login, me, logout } from "./module";
import { authenticate } from "../../utils/auth";

const router = express.Router();

router.post("/login", login);
router.get("/me", authenticate, me);
router.post("/logout", authenticate, logout);

export default router;
