import type { Request, Response, NextFunction } from "express";
import APIError from "../utils/api-error.js";

const errorHandler = (err: Error, req: Request, res: Response, _: NextFunction) => {
  if (err instanceof APIError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
  }

  // Unexpected errors
  console.error(err);
  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
};

export default errorHandler;