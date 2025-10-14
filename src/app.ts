import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import pageRoutes from './routes/page.routes';
import blogRoutes from './routes/blog.routes';
import contactRoutes from './routes/contact.routes';
import authRoutes from './routes/auth.routes';
import productRoutes from './routes/product.routes';
import customerRoutes from './routes/customer.routes';
import errorHandler from './middlewares/error.middleware';

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/pages', pageRoutes);
app.use('/api/blogs', blogRoutes);
app.use('/api/contacts', contactRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/customers', customerRoutes);
app.use(errorHandler);
export default app;
