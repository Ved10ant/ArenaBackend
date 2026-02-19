import prisma from '../../config/prisma';
import { CreateArenaInput } from './arena.types';

export const createArena = async (data: CreateArenaInput, creatorId: string) => {
  return await prisma.arena.create({
    data: {
      ...data,
      ownerId: creatorId,
    },
  });
};

export const listArenas = async () => {
  return await prisma.arena.findMany({
    include: {
      owner: { select: { id: true, name: true } },
      _count: { select: { participants: true } }
    },
    orderBy: { createdAt: 'desc' }
  });
};

export const findArenaById = async (id: string) => {
  return await prisma.arena.findUnique({
    where: { id },
    include: {
      owner: { select: { id: true, name: true } },
      participants: {
        include: {
          user: { select: { id: true, name: true } }
        }
      }
    }
  });
};

export const createParticipant = async (userId: string, arenaId: string) => {
  return await prisma.arenaParticipant.create({
    data: {
      userId,
      arenaId,
    },
  });
};

export const countParticipants = async (arenaId: string) => {
  return await prisma.arenaParticipant.count({
    where: { arenaId },
  });
};

export const findParticipant = async (userId: string, arenaId: string) => {
  return await prisma.arenaParticipant.findUnique({
    where: {
      userId_arenaId: {
        userId,
        arenaId,
      },
    },
  });
};
