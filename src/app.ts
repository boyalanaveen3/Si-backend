import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import blogRoutes from './routes/blog.routes';
import authRoutes from './routes/auth.routes';
import productRoutes from './routes/product.routes';
import customerRoutes from './routes/customer.routes';
import errorHandler from './middlewares/error.middleware';

const app = express();

app.use(cors({
  origin: [
    'https://nphub-frontend-production.up.railway.app',
    'http://localhost:4000',
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
}));

app.use(express.json());
app.use(morgan('dev'));

app.use('/api/blogs', blogRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/customers', customerRoutes);

app.use(errorHandler);

export default app;
