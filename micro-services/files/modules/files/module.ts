import { Request, Response } from "express";
import File from "../../models/file.model";
import TemporaryToken from "../../models/temporary-token.model";
import { v4 as uuidv4 } from "uuid";
import "dotenv/config";
import path from "path";
import fs from "fs";
import { S3Client, GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const uploadLocation = process.env.UPLOAD_LOCATION;
let s3: S3Client;

if (uploadLocation === "s3") {
  s3 = new S3Client({
    region: process.env.AWS_REGION,
    credentials: {
      accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
    },
  });
}

export const upload = async (req: Request, res: Response) => {
  try {
    const file = req.file;
    if (!file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const newFile = await File.create({
      // @ts-ignore
      originalName: file.originalname,
      // @ts-ignore
      storedName: file.filename || file.key,
      // @ts-ignore
      path: file.path || file.location,
      size: file.size,
      // @ts-ignore
      userId: req.user.id,
    });

    res.status(201).json(newFile);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error uploading file" });
  }
};

export const getFile = async (req: Request, res: Response) => {
  try {
    const file = await File.findByPk(req.params.id);
    if (!file) {
      return res.status(404).json({ message: "File not found" });
    }

    const token = await TemporaryToken.create({
      token: uuidv4(),
      fileId: file.id,
      expiresAt: new Date(Date.now() + 10 * 60 * 1000), // 10 minutes
    });

    if (uploadLocation === "s3") {
      const command = new GetObjectCommand({
        Bucket: process.env.AWS_S3_BUCKET!,
        Key: file.storedName,
      });
      const url = await getSignedUrl(s3, command, { expiresIn: 600 });
      return res.json({ url });
    } else {
      const url = `${req.protocol}://${req.get("host")}/files/${
        file.id
      }/download?token=${token.token}`;
      return res.json({ url });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error getting file" });
  }
};

export const downloadFile = async (req: Request, res: Response) => {
  try {
    const { token } = req.query;
    if (!token) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const tempToken = await TemporaryToken.findOne({
      where: { token: token as string },
    });
    if (!tempToken) {
      return res.status(401).json({ message: "Invalid token" });
    }

    if (tempToken.expiresAt < new Date()) {
      return res.status(401).json({ message: "Token expired" });
    }

    const file = await File.findByPk(tempToken.fileId);
    if (!file) {
      return res.status(404).json({ message: "File not found" });
    }

    if (uploadLocation === "s3") {
      const command = new GetObjectCommand({
        Bucket: process.env.AWS_S3_BUCKET!,
        Key: file.storedName,
      });
      const url = await getSignedUrl(s3, command, { expiresIn: 600 });
      res.redirect(url);
    } else {
      const filePath = path.join(__dirname, "../../uploads", file.storedName);
      if (fs.existsSync(filePath)) {
        res.download(filePath, file.originalName);
      } else {
        res.status(404).json({ message: "File not found" });
      }
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error downloading file" });
  }
};
