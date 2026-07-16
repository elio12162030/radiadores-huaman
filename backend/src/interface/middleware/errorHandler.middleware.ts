import { Request, Response, NextFunction } from 'express';
import { AppError, ValidationError } from '@shared/errors';
import { ZodError } from 'zod';

export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  // Handle Custom Operational Errors
  if (err instanceof AppError) {
    const responseBody: any = {
      success: false,
      message: err.message,
      code: err.code,
    };

    if (err instanceof ValidationError) {
      responseBody.errors = err.errors;
    }

    res.status(err.statusCode).json(responseBody);
    return;
  }

  // Handle Zod Validation Errors
  if (err instanceof ZodError) {
    const errors = err.errors.map((e) => ({
      field: e.path.join('.'),
      message: e.message,
    }));

    res.status(400).json({
      success: false,
      message: 'Errores de validación de datos.',
      code: 'VALIDATION_ERROR',
      errors,
    });
    return;
  }

  // Handle Syntax Errors (e.g., malformed JSON payload)
  if (err instanceof SyntaxError && 'status' in err && err.status === 400) {
    res.status(400).json({
      success: false,
      message: 'Cuerpo de petición JSON malformado.',
      code: 'MALFORMED_JSON',
    });
    return;
  }

  // Handle Internal Errors (non-operational)
  console.error('💥 Unhandled Internal Error:', err);

  res.status(500).json({
    success: false,
    message: 'Ha ocurrido un error interno en el servidor.',
    code: 'INTERNAL_SERVER_ERROR',
  });
}
