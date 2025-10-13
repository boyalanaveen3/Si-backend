import { Request, Response } from 'express';
import Page from '../models/Page.model';
import {
  createRequestLog,
  createResponseLog,
  getLogger,
} from '../utils/logger';

const logger = getLogger('page');

export const getPage = async (req: Request, res: Response) => {
  const requestLog = createRequestLog(req);

  try {
    const slug = req.params.slug;
    const page = await Page.findOne({ slug });
    if (!page) {
      logger.warn('Page not found', {
        request: requestLog,
        response: createResponseLog(404),
      });
      return res.status(404).json({ status: 404, message: 'Not found' });
    }

    const status = 200;
    logger.info('Get page', {
      request: requestLog,
      response: createResponseLog(status, { id: page.id }),
    });
    res.status(status).json({ status, data: page });
  } catch (err: any) {
    logger.error('Get page failed', {
      request: requestLog,
      response: createResponseLog(500),
      error: err.message,
    });
    res.status(500).json({ status: 500, message: 'Failed to fetch page' });
  }
};

export const upsertPage = async (req: Request, res: Response) => {
  const requestLog = createRequestLog(req, { includeBody: true });

  try {
    const slug = req.params.slug;
    const page = await Page.findOneAndUpdate({ slug }, req.body, { upsert: true, new: true });
    const status = 200;
    logger.info('Upsert page', {
      request: requestLog,
      response: createResponseLog(status, { id: page?.id }),
    });
    res.status(status).json({ status, data: page });
  } catch (err: any) {
    logger.error('Upsert page failed', {
      request: requestLog,
      response: createResponseLog(500),
      error: err.message,
    });
    res.status(500).json({ status: 500, message: 'Failed to update page' });
  }
};
