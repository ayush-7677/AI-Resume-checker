import multer from "multer";
import { AppError } from "../utils/AppError.js";

const storage = multer.memoryStorage();

export const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 1,
  },
  fileFilter(_req, file, callback) {
    const isPdf =
      file.mimetype === "application/pdf" || /\.pdf$/i.test(file.originalname || "");

    if (!isPdf) {
      callback(new AppError("Only PDF files are supported. Please upload a .pdf file.", 400));
      return;
    }

    callback(null, true);
  },
});
