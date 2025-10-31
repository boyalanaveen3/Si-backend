import dotenv from 'dotenv';
dotenv.config();

export default {
  port: process.env.PORT || 4000,
  mongoUri: process.env.MONGO_URI || 'mongodb://localhost:27017/website_db',
  jwtSecret: process.env.JWT_SECRET || 'change_this',
  adminEmail: process.env.ADMIN_EMAIL || 'boyalanavee103@gmail.com',
  email: {
    host: process.env.EMAIL_HOST || 'smtp-relay.brevo.com',
    port: parseInt(process.env.EMAIL_PORT || '587'),
    user: process.env.EMAIL_USER || 'apikey',
    pass: process.env.EMAIL_PASS || '',
    from: process.env.EMAIL_FROM || 'notifications@yourdomain.com',
  },
};
