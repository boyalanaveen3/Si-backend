import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import blogRoutes from './routes/blog.routes';
import authRoutes from './routes/auth.routes';
import productRoutes from './routes/product.routes';
import customerRoutes from './routes/customer.routes';
import errorHandler from './middlewares/error.middleware';

const app = express();

const allowedOrigins = [
  'https://nphub-frontend-production.up.railway.app', // Production frontend
  'http://localhost:1234', // Local dev (adjust if your frontend runs elsewhere)
];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps or curl)
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) return callback(null, true);
      return callback(new Error('CORS not allowed for this origin'));
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  })
);

// handle preflight requests
app.options('*', cors());

app.use(express.json());
app.use(morgan('dev'));

app.use('/api/blogs', blogRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/customers', customerRoutes);

app.use(errorHandler);

export default app;
