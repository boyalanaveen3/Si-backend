import { Request, Response } from 'express';
import Contact from '../models/Contact.model';
import {
  createRequestLog,
  createResponseLog,
  getLogger,
} from '../utils/logger';

const logger = getLogger('contact');

export const submitContact = async (req: Request, res: Response) => {
  const requestLog = createRequestLog(req, { includeBody: true });

  try {
    const payload = req.body;
    const contact = await Contact.create(payload);
    const status = 201;
    logger.info('Submit contact', {
      request: requestLog,
      response: createResponseLog(status, { id: contact.id }),
    });
    res.status(status).json({ status, data: contact });
  } catch (err: any) {
    logger.error('Submit contact failed', {
      request: requestLog,
      response: createResponseLog(500),
      error: err.message,
    });
    res.status(500).json({ status: 500, message: 'Failed to submit contact' });
  }
};

export const listContacts = async (_req: Request, res: Response) => {
  const requestLog = createRequestLog(_req);

  try {
    const contacts = await Contact.find().sort({ createdAt: -1 }).limit(100);
    const status = 200;
    logger.info('List contacts', {
      request: requestLog,
      response: createResponseLog(status, { count: contacts.length }),
    });
    res.status(status).json({ status, data: contacts });
  } catch (err: any) {
    logger.error('List contacts failed', {
      request: requestLog,
      response: createResponseLog(500),
      error: err.message,
    });
    res.status(500).json({ status: 500, message: 'Failed to fetch contacts' });
  }
};
