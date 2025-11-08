import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import blogRoutes from './routes/blog.routes.js';
import authRoutes from './routes/auth.routes.js';
import productRoutes from './routes/product.routes.js';
import customerRoutes from './routes/customer.routes.js';
import errorHandler from './middlewares/error.middleware.js';
import "npm:express";
import "npm:cors";
import "npm:morgan";
const app = express();

const FRONTEND_URL = 'https://nphub-frontend-production.up.railway.app';

app.use((req, _res, next) => {
  console.log('🔹 Incoming Origin:', req.headers.origin);
  next();
});

// ✅ Works both locally and on Railway
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      if (origin === FRONTEND_URL || origin.startsWith('http://localhost')) {
        return callback(null, true);
      }
      console.warn(`CORS Blocked Origin: ${origin}`);
      return callback(new Error('CORS not allowed'));
    },
    credentials: true,
  })
);

// ✅ Explicit fallback for Railway proxies
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', FRONTEND_URL);
  res.header('Access-Control-Allow-Credentials', 'true');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }
  next();
});

app.use(express.json());
app.use(morgan('dev'));

app.use('/api/blogs', blogRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/customers', customerRoutes);

app.use(errorHandler);

export default app;
