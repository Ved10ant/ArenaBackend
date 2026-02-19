import { Request, Response, NextFunction } from 'express';
import * as userService from './user.service';
import { sendResponse } from '../../utils/response';

export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await userService.register(req.body);
    sendResponse(res, 201, data, 'User registered successfully');
  } catch (error) {
    next(error);
  }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await userService.login(req.body);
    sendResponse(res, 200, data, 'Login successful');
  } catch (error) {
    next(error);
  }
};

export const getProfile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await userService.getProfile(req.user!.id);
    sendResponse(res, 200, user, 'Profile retrieved');
  } catch (error) {
    next(error);
  }
};
