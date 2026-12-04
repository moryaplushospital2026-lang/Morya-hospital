import fs from "fs";
import crypto from "crypto";
import path from "path";
import { fileTypeFromFile } from "file-type";
import multer from "multer";

const uploadDir = path.resolve("backend/uploads");
const allowedImageExtensions = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const allowedImageMimeTypes = new Set(["image/jpeg", "image/png", "image/webp"]);
const extensionsByMime = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};

fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: uploadDir,
  filename: (_req, file, cb) => {
    const extension = extensionsByMime[file.mimetype] || ".bin";
    cb(null, `${crypto.randomUUID()}${extension}`);
  },
});

export const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase();
    if (!allowedImageExtensions.has(extension) || !allowedImageMimeTypes.has(file.mimetype)) {
      cb(new Error("Only JPG, PNG, and WEBP image uploads are allowed"));
      return;
    }
    cb(null, true);
  },
});

export async function validateUploadedImage(req, _res, next) {
  if (!req.file) {
    next();
    return;
  }

  try {
    const detected = await fileTypeFromFile(req.file.path);
    if (
      !detected ||
      !allowedImageMimeTypes.has(detected.mime) ||
      detected.mime !== req.file.mimetype
    ) {
      await fs.promises.rm(req.file.path, { force: true });
      next(new Error("The uploaded file is not a valid JPG, PNG, or WEBP image"));
      return;
    }

    next();
  } catch (error) {
    await fs.promises.rm(req.file.path, { force: true });
    next(error);
  }
}

export function uploadedPath(req, fieldName = "image") {
  return req.file ? `/uploads/${req.file.filename}` : req.body[fieldName] || null;
}
