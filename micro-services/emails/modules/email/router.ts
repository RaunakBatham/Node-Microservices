import express from "express";
import { sendEmail } from "./module";
const router = express.Router();

router.get("/", sendEmail);

export default router;
