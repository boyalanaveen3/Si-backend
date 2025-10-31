import mongoose from 'mongoose';
import config from '../config';

export const connectDB = async () => {
  try {
    const mongoUri = config.mongoUri;
    console.log('Connecting to MongoDB host:', new URL(mongoUri).host);
    await mongoose.connect(mongoUri, {
      tls: true,
      tlsAllowInvalidCertificates: false,
    });
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error', err);
    process.exit(1);
  }
};
