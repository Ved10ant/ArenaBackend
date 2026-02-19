import { Router } from 'express';
import * as arenaController from './arena.controller';
import { validate } from '../../middlewares/validate.middleware';
import { createArenaSchema, joinArenaSchema } from './arena.schema';
import { protect } from '../../middlewares/auth.middleware';

const router = Router();

router.post('/', protect, validate(createArenaSchema), arenaController.createArena);
router.get('/', arenaController.listArenas);
router.get('/:id', arenaController.getArena);
router.post('/:id/join', protect, validate(joinArenaSchema), arenaController.joinArena);

export default router;
