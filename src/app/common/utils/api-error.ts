class APIError extends Error {
  statusCode: number;
  isOperational: boolean;

  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }

  static badRequest(message = "Bad request") {
    return new APIError(400, message);
  }

  static unauthorized(message = "Unauthorized") {
    return new APIError(401, message);
  }

  static conflict(message = "Conflict") {
    return new APIError(409, message);
  }

  static forbidden(message = "forbidden") {
    return new APIError(403, message);
  }

  static notfound(message = "notfound") {
    return new APIError(404, message);
  }

  static internalServer(message = "internalserver") {
    return new APIError(500, message);
  }
}

export default APIError;