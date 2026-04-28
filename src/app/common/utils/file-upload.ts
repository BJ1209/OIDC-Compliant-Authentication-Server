import APIError from "./api-error.js";

export function generateFileName(file: Express.Multer.File): string {
  const lastIndexOfDot = file.originalname.lastIndexOf(".");

  if (lastIndexOfDot === -1) {
    throw APIError.badRequest("Invalid file name");
  }

  const extension = file.originalname.substring(lastIndexOfDot);
  return file.fieldname + '-' + Date.now() + '-' + Math.round(Math.random() * 1E9) + extension;
}