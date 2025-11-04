import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import blogRoutes from './routes/blog.routes';
import authRoutes from './routes/auth.routes';
import productRoutes from './routes/product.routes';
import customerRoutes from './routes/customer.routes';
import errorHandler from './middlewares/error.middleware';

const app = express();
app.use((req, res, next) => {
  const allowedOrigin = 'https://nphub-frontend-production.up.railway.app';
  res.header('Access-Control-Allow-Origin', allowedOrigin);
  res.header('Vary', 'Origin'); // prevent caching by proxy/CDN
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header(
    'Access-Control-Allow-Headers',
    'Origin, X-Requested-With, Content-Type, Accept, Authorization'
  );
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

app.use(cors({
  origin: [
    'https://nphub-frontend-production.up.railway.app',
    'http://localhost:1234',
  ],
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
