import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import userRoutes from './modules/user/user.routes';
import arenaRoutes from './modules/arena/arena.routes';
import { errorHandler } from './middlewares/error.middleware';
import { AppError } from './utils/error';

const app = express();

// Global Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/v1/auth', userRoutes);
app.use('/api/v1/arenas', arenaRoutes);

// 404 Handler
app.all('*', (req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

// Global Error Handler
app.use(errorHandler);

export default app;
