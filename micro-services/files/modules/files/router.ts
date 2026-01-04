import express from "express";
import { upload, getFile, downloadFile } from "./module";
import * as auth from "../../utils/auth";
import { upload as multerUpload } from "../../utils/upload";

const router = express.Router();

router.post("/upload", auth.authenticate, multerUpload.single("file"), upload);
router.get("/:id", auth.authenticate, getFile);
router.get("/:id/download", auth.authenticate, downloadFile);

export default router;
