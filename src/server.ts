import app from './app';
import { connectDB } from './db/mongoose';

const start = async () => {
  try {
    await connectDB();

    const PORT:any = process.env.PORT || 4000;

    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error('❌ Failed to start the server:', err);
    process.exit(1);
  }
};

start();
