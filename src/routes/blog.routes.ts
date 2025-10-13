import { Router } from 'express';
import {
  listBlogs, getBlog, createBlog, updateBlog, deleteBlog
} from '../controllers/blog.controller';
import auth from '../middlewares/auth.middleware';

const router = Router();
router.get('/', listBlogs);
router.get('/:slug', getBlog);
router.post('/', auth, createBlog);
router.put('/:bid', auth, updateBlog);
router.delete('/:id', auth, deleteBlog);
export default router;
