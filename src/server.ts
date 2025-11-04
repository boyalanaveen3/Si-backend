import app from './app';
import config from './config';
import { connectDB } from './db/mongoose';

const start = async () => {
  try {
    await connectDB();

    // Railway gives dynamic port; fallback to 4000 for local
    const PORT:any = process.env.PORT || config.port || 4000;

    // Listen on all network interfaces (important for Railway)
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error(' Failed to start the server:', err);
    process.exit(1);
  }
};

start();
