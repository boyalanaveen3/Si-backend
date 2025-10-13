import { Router } from 'express';
import { getPage, upsertPage } from '../controllers/page.controller';
import auth from '../middlewares/auth.middleware';

const router = Router();
router.get('/:slug', getPage);
router.put('/:slug', auth, upsertPage);
export default router;
