import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import blogRoutes from './routes/blog.routes.js';
import authRoutes from './routes/auth.routes.js';
import productRoutes from './routes/product.routes.js';
import customerRoutes from './routes/customer.routes.js';
import errorHandler from './middlewares/error.middleware.js';

const app = express();

const allowedOrigins = [
  'https://nphub-frontend-production.up.railway.app', // ✅ your deployed frontend
  'http://localhost:1234', // local dev
  'http://localhost:3000', // optional for Next.js
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true); // allow Postman, SSR, etc.

      // normalize (remove trailing slashes)
      const normalizedOrigin = origin.replace(/\/$/, '');
      if (allowedOrigins.includes(normalizedOrigin)) {
        return callback(null, true);
      }

      console.warn(`❌ Blocked by CORS: ${origin}`);
      return callback(new Error('CORS not allowed for this origin'));
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  })
);

// Handle preflight requests properly
app.options('*', cors());

// Core middlewares
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.use('/api/blogs', blogRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/customers', customerRoutes);

// Error middleware
app.use(errorHandler);

export default app;
