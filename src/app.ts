import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import blogRoutes from './routes/blog.routes.js';
import authRoutes from './routes/auth.routes.js';
import productRoutes from './routes/product.routes.js';
import customerRoutes from './routes/customer.routes.js';
import errorHandler from './middlewares/error.middleware.js';

const app = express();

// ✅ Allowed origins — add all frontends that will access your API
const allowedOrigins = [
  'https://nphub-frontend-production.up.railway.app', // Production frontend
  'http://localhost:1234', // Local dev
  'http://localhost:3000', // (Optional) if using Next.js locally
];

// ✅ Configure CORS safely
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no Origin (Postman, mobile apps, server-side)
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      } else {
        console.warn(`❌ Blocked by CORS: ${origin}`);
        return callback(new Error('CORS not allowed for this origin'));
      }
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true, // Allow cookies and Authorization headers
  })
);

// ✅ Handle preflight requests globally
app.options('*', cors());

// ✅ Middleware
app.use(express.json());
app.use(morgan('dev'));

// ✅ Routes
app.use('/api/blogs', blogRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/customers', customerRoutes);

// ✅ Error handling
app.use(errorHandler);

export default app;
