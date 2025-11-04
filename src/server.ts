import app from './app';
import { connectDB } from './db/mongoose';

const start = async () => {
  await connectDB();
  const PORT = process.env.PORT  || 4000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
  
};

start().catch(err => {
  console.error('Failed to start', err);
});
