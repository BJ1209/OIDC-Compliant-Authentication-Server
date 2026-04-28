import type { Request, Response, NextFunction } from "express";
import APIError from "../utils/api-error.js";
import multer from "multer";

const errorHandler = (err: Error, req: Request, res: Response, _: NextFunction) => {
  if (err instanceof APIError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
  }

  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        success: false,
        message: 'File too large.'
      });
    }
    if (err.code === 'LIMIT_FILE_COUNT') {
      return res.status(400).json({
        success: false,
        message: 'Too many files'
      });
    }
    if (err.code === 'LIMIT_UNEXPECTED_FILE') {
      return res.status(400).json({
        success: false,
        message: 'Unexpected file field'
      });
    }
  }

  // Unexpected errors
  console.error(err);
  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
};

export default errorHandler;