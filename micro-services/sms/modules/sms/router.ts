import express from "express";
import { createMessage } from "./module";
const router = express.Router();

router.get("/", createMessage);

export default router;
