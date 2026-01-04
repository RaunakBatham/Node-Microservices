import multer from "multer";
import multerS3 from "multer-s3";
import { S3Client } from "@aws-sdk/client-s3";
import "dotenv/config";
import { v4 as uuidv4 } from "uuid";
import path from "path";

const uploadLocation = process.env.UPLOAD_LOCATION;

let storage;

if (uploadLocation === "s3") {
  const s3 = new S3Client({
    region: process.env.AWS_REGION,
    credentials: {
      accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
    },
  });
  storage = multerS3({
    s3: s3,
    bucket: process.env.AWS_S3_BUCKET!,
    metadata: function (req, file, cb) {
      cb(null, { fieldName: file.fieldname });
    },
    key: function (req, file, cb) {
      cb(null, `${uuidv4()}-${file.originalname}`);
    },
  });
} else {
  storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, "uploads/");
    },
    filename: function (req, file, cb) {
      cb(null, `${uuidv4()}-${file.originalname}`);
    },
  });
}

export const upload = multer({ storage: storage });
