import dotenv from "dotenv";
dotenv.config();

const getEnv = (key: string, fallback?: string): string => {
  const value = process.env[key] || fallback;
  if (!value) {
    throw new Error(`❌ Missing environment variable: ${key}`);
  }
  return value;
};

export default {
  port: Number(process.env.PORT) || 4000,
  mongoUri: getEnv("MONGO_URI"),
  jwtSecret: getEnv("JWT_SECRET"),
  email: {
    host: getEnv("EMAIL_HOST", "smtp.gmail.com"),
    port: Number(process.env.EMAIL_PORT) || 587,
    user: getEnv("EMAIL_USER", process.env.EMAIL_FROM),
    pass: getEnv("EMAIL_PASS"),
    from: getEnv("EMAIL_FROM"),
  },
};
