import { Router } from 'express';
import { submitContact, listContacts } from '../controllers/contact.controller';
import auth from '../middlewares/auth.middleware';

const router = Router();
router.post('/', submitContact);
router.get('/', auth, listContacts);
export default router;
