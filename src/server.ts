import app from './app';
import config from './config';
import { connectDB } from './db/mongoose';

const start = async () => {
  await connectDB();
  app.listen(config.port, () => {
    console.log(`Server running on port ${config.port}`);
  });
  
};

start().catch(err => {
  console.error('Failed to start', err);
});
