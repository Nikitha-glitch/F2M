/**
 * Error Handling Utility
 * Provides consistent error response structure and HTTP status codes
 */

const { HTTP_STATUS, ERROR_MESSAGES } = require('../constants');

class AppError extends Error {
  constructor(message, statusCode = HTTP_STATUS.INTERNAL_SERVER_ERROR) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * Standardized error response helper
 */
const sendErrorResponse = (res, error, statusCode = HTTP_STATUS.INTERNAL_SERVER_ERROR) => {
  const response = {
    success: false,
    message: error.message || ERROR_MESSAGES.SERVER_ERROR,
    statusCode
  };

  // Include stack trace only in development
  if (process.env.NODE_ENV === 'development') {
    response.stack = error.stack;
  }

  return res.status(statusCode).json(response);
};

/**
 * Validation error handler
 */
const handleValidationError = (error) => {
  if (error.name === 'ValidationError') {
    const messages = Object.values(error.errors)
      .map(err => err.message)
      .join(', ');
    return new AppError(messages, HTTP_STATUS.BAD_REQUEST);
  }
  return error;
};

/**
 * Database error handler
 */
const handleDatabaseError = (error) => {
  // Duplicate key error
  if (error.code === 11000) {
    const field = Object.keys(error.keyPattern)[0];
    const message = `${field} already exists`;
    return new AppError(message, HTTP_STATUS.CONFLICT);
  }

  // Cast error (invalid ObjectId)
  if (error.name === 'CastError') {
    return new AppError('Invalid ID format', HTTP_STATUS.BAD_REQUEST);
  }

  return error;
};

/**
 * Async error wrapper - catches errors in async controllers
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

/**
 * Global error middleware
 */
const errorMiddleware = (err, req, res, next) => {
  err.statusCode = err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR;

  // If error is not operational or is from database
  if (!err.isOperational) {
    err = handleDatabaseError(err);
    err = handleValidationError(err);
  }

  // Log error
  console.error({
    timestamp: new Date().toISOString(),
    method: req.method,
    path: req.path,
    statusCode: err.statusCode,
    message: err.message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });

  return sendErrorResponse(res, err, err.statusCode);
};

/**
 * 404 Not Found middleware
 */
const notFoundMiddleware = (req, res, next) => {
  const error = new AppError(
    `Route ${req.originalUrl} not found`,
    HTTP_STATUS.NOT_FOUND
  );
  next(error);
};

module.exports = {
  AppError,
  sendErrorResponse,
  handleValidationError,
  handleDatabaseError,
  asyncHandler,
  errorMiddleware,
  notFoundMiddleware
};
