import app from './app';
import config from './config';
import { connectDB } from './db/mongoose';
import logger from './utils/logger';

const start = async () => {
  await connectDB();
  app.listen(config.port, () => {
    logger.info(`Server listening on port ${config.port}`);
  });
};

start().catch(err => {
  logger.error('Failed to start', err);
});
