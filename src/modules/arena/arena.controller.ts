import { Request, Response, NextFunction } from 'express';
import * as arenaService from './arena.service';
import { sendResponse } from '../../utils/response';

export const createArena = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await arenaService.createArena(req.body, req.user!.id);
    sendResponse(res, 201, data, 'Arena created successfully');
  } catch (error) {
    next(error);
  }
};

export const listArenas = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await arenaService.listArenas();
    sendResponse(res, 200, data, 'Arenas retrieved successfully');
  } catch (error) {
    next(error);
  }
};

export const getArena = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await arenaService.getArena(req.params.id);
    sendResponse(res, 200, data, 'Arena details retrieved');
  } catch (error) {
    next(error);
  }
};

export const joinArena = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await arenaService.joinArena(req.params.id, req.user!.id);
    sendResponse(res, 200, null, 'Joined arena successfully');
  } catch (error) {
    next(error);
  }
};
