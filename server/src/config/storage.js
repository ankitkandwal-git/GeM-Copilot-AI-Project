const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const multer = require("multer");
const ApiError = require("../utils/ApiError.js");

const UPLOAD_DIR = path.resolve(process.cwd(), "uploads", "documents");
const MAX_FILE_SIZE = 20 * 1024 * 1024; // 20 MB
const ALLOWED_EXTENSIONS = new Set([".pdf", ".doc", ".docx"]);

// Ensure upload directory exists
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const sanitizeBaseName = (filename) => {
  const base = path.basename(filename, path.extname(filename));
  return base.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 60) || "document";
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOAD_DIR);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const safeName = sanitizeBaseName(file.originalname);
    const uniqueId = crypto.randomUUID();
    cb(null, `${safeName}-${uniqueId}${ext}`);
  },
});

const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if (!ALLOWED_EXTENSIONS.has(ext)) {
    return cb(
      new ApiError(
        400,
        `Unsupported file type '${ext || "unknown"}'. Allowed types: pdf, doc, docx`
      )
    );
  }
  cb(null, true);
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: MAX_FILE_SIZE,
  },
});

module.exports = {
  upload,
  UPLOAD_DIR,
  MAX_FILE_SIZE,
  ALLOWED_EXTENSIONS,
};
