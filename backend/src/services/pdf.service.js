import pdfParse from "pdf-parse/lib/pdf-parse.js";
import { AppError } from "../utils/AppError.js";

export async function extractTextFromPdf(buffer) {
  if (!buffer || buffer.length === 0) {
    throw new AppError("The uploaded PDF is empty.", 422);
  }

  let text = "";
  try {
    const result = await pdfParse(buffer);
    text = result.text || "";
  } catch {
    throw new AppError(
      "We could not read this PDF. It may be corrupted or password protected.",
      422,
    );
  }

  const normalized = text
    .replace(/\u0000/g, "")
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/ *\n */g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  const wordCount = normalized.split(/\s+/).filter(Boolean).length;

  if (normalized.length < 100 || wordCount < 15) {
    throw new AppError(
      "Could not extract readable text. Please upload a text-based PDF rather than a scanned image.",
      422,
    );
  }

  return normalized;
}
