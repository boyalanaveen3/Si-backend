import { Router } from 'express';
import { submitContact, listContacts } from '../controllers/contact.controller';

const router = Router();
router.post('/', submitContact);
router.get('/', listContacts);
export default router;
