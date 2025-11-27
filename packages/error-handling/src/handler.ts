import { AppError } from './errors';

export interface ErrorResponse {
  error: string;
  code: string;
  message: string;
  statusCode: number;
  details?: Record<string, unknown>;
}

/**
 * Converts an error to a standard error response.
 */
export function toErrorResponse(error: Error): ErrorResponse {
  if (error instanceof AppError) {
    return {
      error: error.name,
      code: error.code,
      message: error.message,
      statusCode: error.statusCode,
      details: error.context,
    };
  }

  // Unknown error - don't expose details in production
  return {
    error: 'InternalServerError',
    code: 'INTERNAL_ERROR',
    message: process.env.NODE_ENV === 'production'
      ? 'An unexpected error occurred'
      : error.message,
    statusCode: 500,
  };
}

/**
 * Determines if an error is operational (expected) vs programmer error.
 */
export function isOperationalError(error: Error): boolean {
  if (error instanceof AppError) {
    return error.isOperational;
  }
  return false;
}

/**
 * Error handler for uncaught exceptions.
 */
export function handleUncaughtException(error: Error): void {
  console.error('UNCAUGHT EXCEPTION:', error);

  if (!isOperationalError(error)) {
    // Programmer error - exit process
    process.exit(1);
  }
}
