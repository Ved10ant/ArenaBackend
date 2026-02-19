import { Response } from 'express';

export const sendResponse = (res: Response, statusCode: number, data: any, message: string = 'Success') => {
  res.status(statusCode).json({
    status: `${statusCode}`.startsWith('4') ? 'fail' : 'success',
    message,
    data,
  });
};
