import dotenv from 'dotenv';
dotenv.config();

import app from './app';
import prisma from './config/prisma';

const port = process.env.PORT || 3000;

const startServer = async () => {
  try {
    // Test DB connection
    await prisma.$connect();
    console.log('Database connected successfully');

    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
