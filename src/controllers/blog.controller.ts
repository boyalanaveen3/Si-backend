import { Request, Response } from 'express';
import Blog from '../models/Blog.model';
import { createRequestLog, createResponseLog, getLogger } from '../utils/logger';

const logger = getLogger('blog');

export const listBlogs = async (req: Request, res: Response) => {
  const requestLog = createRequestLog(req);

  try {
    const q = req.query.q as string | undefined;
    const filter: any = { published: true };
    if (q) filter.$text = { $search: q };
    const blogs = await Blog.find(filter).sort({ createdAt: -1 }).limit(50);
    const status = 200;
    logger.info('List blogs', {
      request: requestLog,
      response: createResponseLog(status, { count: blogs.length }),
    });
    res.status(status).json({ status, data: blogs });
  } catch (err: any) {
    logger.error('List blogs failed', {
      request: requestLog,
      response: createResponseLog(500),
      error: err.message,
    });
    res.status(500).json({ status: 500, message: 'Failed to fetch blogs' });
  }
};

export const getBlog = async (req: Request, res: Response) => {
  const requestLog = createRequestLog(req);

  try {
    const slug = req.params.slug;
    const blog = await Blog.findOne({ slug });
    if (!blog) {
      logger.warn('Blog not found', {
        request: requestLog,
        response: createResponseLog(404),
      });
      return res.status(404).json({ status: 404, message: 'Not found' });
    }
    const status = 200;
    logger.info('Get blog', {
      request: requestLog,
      response: createResponseLog(status, { id: blog.id }),
    });
    res.status(status).json({ status, data: blog });
  } catch (err: any) {
    logger.error('Get blog failed', {
      request: requestLog,
      response: createResponseLog(500),
      error: err.message,
    });
    res.status(500).json({ status: 500, message: 'Failed to fetch blog' });
  }
};

export const createBlog = async (req: Request, res: Response) => {
  const requestLog = createRequestLog(req, { includeBody: true });

  try {
    const blog = await Blog.create(req.body);
    const status = 201;
    logger.info('Create blog', {
      request: requestLog,
      response: createResponseLog(status, { id: blog.id }),
    });
    res.status(status).json({ status, data: blog });
  } catch (err: any) {
    logger.error('Create blog failed', {
      request: requestLog,
      response: createResponseLog(500),
      error: err.message,
    });
    res.status(500).json({ status: 500, message: 'Failed to create blog' });
  }
};

export const updateBlog = async (req: Request, res: Response) => {
  const { slug } = req.params;
  const requestLog = createRequestLog(req, { includeBody: true });

  if (!slug) {
    logger.warn('Update blog missing slug', {
      request: requestLog,
      response: createResponseLog(400),
    });
    return res.status(400).json({ status: 400, message: 'slug is required' });
  }

  try {
    const blog = await Blog.findOneAndUpdate({ slug }, req.body, { new: true });
    if (!blog) {
      logger.warn('Update blog not found', {
        request: requestLog,
        response: createResponseLog(404),
      });
      return res.status(404).json({ status: 404, message: 'Not found' });
    }
    const status = 200;
    logger.info('Update blog', {
      request: requestLog,
      response: createResponseLog(status, { id: blog.id }),
    });
    res.status(status).json({ status, data: blog });
  } catch (err: any) {
    logger.error('Update blog failed', {
      request: requestLog,
      response: createResponseLog(500),
      error: err.message,
    });
    res.status(500).json({ status: 500, message: 'Failed to update blog' });
  }
};


export const deleteBlog = async (req: Request, res: Response) => {
  const requestLog = createRequestLog(req);

  try {
    const { id } = req.params;
    await Blog.findByIdAndDelete(id);
    const status = 200;
    logger.info('Delete blog', {
      request: requestLog,
      response: createResponseLog(status, { id }),
    });
    res.status(status).json({ status, message: 'Deleted' });
  } catch (err: any) {
    logger.error('Delete blog failed', {
      request: requestLog,
      response: createResponseLog(500),
      error: err.message,
    });
    res.status(500).json({ status: 500, message: 'Failed to delete blog' });
  }
};
