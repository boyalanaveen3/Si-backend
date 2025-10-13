import { Router } from 'express';
import { submitForm, getSubmissions } from '../controllers/customer.controller';
import auth from '../middlewares/auth.middleware';

const router = Router();
router.post('/submit', submitForm);
router.get('/submissions', auth, getSubmissions);
export default router;