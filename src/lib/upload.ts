// Reusable file upload setup for routes
import multer from "multer";
import fs from "node:fs";
import path from "node:path";
import { AppError } from "../utils/app-error.js";

// Where uploaded files are stored
export const UPLOAD_DIR = path.resolve("uploads");

// Allowed MIME types, keyed by a friendly name
const MIME_TYPES: Record<string, string> = {
  image: "image",
  pdf: "application/pdf",
  // add more as needed
};

// Build a multer instance with shared storage, filter, and size limits
export function createUpload(
  opts: {
    dir?: string;
    maxSizeMB?: number;
  } = {},
): multer.Multer {
  const dir = opts.dir ?? UPLOAD_DIR;
  fs.mkdirSync(dir, { recursive: true });

  const storage = multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, dir),
    filename: (_req, file, cb) => {
      // Unique name: timestamp + random + original extension
      const ext = path.extname(file.originalname);
      cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
    },
  });

  const fileFilter = (
    _req: Express.Request,
    file: Express.Multer.File,
    cb: multer.FileFilterCallback,
  ) => {
    if (Object.values(MIME_TYPES).includes(file.mimetype)) {
      cb(null, true);
      return;
    }
    cb(AppError.badRequest(`Unsupported file type: ${file.mimetype}`));
  };

  return multer({
    storage,
    fileFilter,
    limits: { fileSize: (opts.maxSizeMB ?? 5) * 1024 * 1024 },
  });
}

// Pre-configured uploader for named rider documents (up to 5 files)
export const documentsUpload = createUpload({ maxSizeMB: 10 }).fields([
  { name: "idProof", maxCount: 1 },
  { name: "vehicleInsurance", maxCount: 1 },
  { name: "drivingLicense", maxCount: 1 },
]);

// Helpers to attach uploaded file paths onto the request body
const DOCUMENT_FIELDS = [
  "idProof",
  "vehicleInsurance",
  "drivingLicense",
] as const;

// Map uploaded files into body.documents, keyed by field name
export function mapDocuments(
  files: Express.Multer.File[] | undefined,
): Record<string, string> {
  const documents: Record<string, string> = {};

  for (const file of files ?? []) {
    const field = DOCUMENT_FIELDS.find((f) => f === file.fieldname);
    if (field) {
      documents[field] = `/uploads/${file.filename}`;
    }
  }

  return documents;
}
