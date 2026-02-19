import * as arenaRepository from './arena.repository';
import { CreateArenaInput } from './arena.types';
import { AppError } from '../../utils/error';

export const createArena = async (input: CreateArenaInput, userId: string) => {
  return await arenaRepository.createArena(input, userId);
};

export const listArenas = async () => {
  return await arenaRepository.listArenas();
};

export const getArena = async (id: string) => {
  const arena = await arenaRepository.findArenaById(id);
  if (!arena) throw new AppError('Arena not found', 404);
  return arena;
};

export const joinArena = async (arenaId: string, userId: string) => {
  const arena = await arenaRepository.findArenaById(arenaId);
  if (!arena) throw new AppError('Arena not found', 404);

  const existingParticipant = await arenaRepository.findParticipant(userId, arenaId);
  if (existingParticipant) {
    throw new AppError('User already joined this arena', 400);
  }

  const currentCount = await arenaRepository.countParticipants(arenaId);
  if (currentCount >= arena.capacity) {
    throw new AppError('Arena is full', 400);
  }

  return await arenaRepository.createParticipant(userId, arenaId);
};
