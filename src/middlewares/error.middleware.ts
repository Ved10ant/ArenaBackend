import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/error';

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  let error = { ...err };
  error.message = err.message;
  error.statusCode = err.statusCode || 500;

  // Prisma unique constraint error
  if (err.name === 'PrismaClientKnownRequestError') { // Although name is lost in copy sometimes, checking err.code is safer if err object is passed directly.
       // However, here we copied ...err usually doesn't copy name/prototype props details well.
       // Better to check original err checks
  }
  
  if (err.code === 'P2002') {
    const target = err.meta?.target ? (err.meta.target as string[]).join(', ') : 'field';
    error = new AppError(`Duplicate value for: ${target}`, 400);
    error.message = `Duplicate value for: ${target}`;
  } else if (err.name === 'PrismaClientKnownRequestError') {
     // fallback for other prisma errors if needed
  }
  
  // AppError instance check for stack trace etc?
  // If original err was AppError, we want to keep it.
  if (err instanceof AppError) {
      error = err;
  }

  res.status(error.statusCode).json({
    status: error.status || 'error',
    message: error.message || 'Internal Server Error'
  });
};
