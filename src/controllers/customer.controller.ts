import { Request, Response } from 'express';
import Customer from '../models/Customer.model';
import { sendContactFormEmail } from '../utils/email';
import {
  createRequestLog,
  createResponseLog,
  getLogger,
} from '../utils/logger';

const logger = getLogger('customer');

// User submits form (public)
export const submitForm = async (req: Request, res: Response) => {
  const requestLog = createRequestLog(req, { includeBody: true });

  try {
    const customer = await Customer.create(req.body);
    
    // Send email to admin
    try {
      await sendContactFormEmail(req.body);
    } catch (emailErr: any) {
      logger.warn('Failed to send email notification', { error: emailErr.message });
    }
    
    const status = 201;
    logger.info('Submit customer form', {
      request: requestLog,
      response: createResponseLog(status, { id: customer.id }),
    });
    res
      .status(status)
      .json({ status, message: 'Form submitted successfully', data: customer });
  } catch (err: any) {
    logger.error('Submit customer form failed', {
      request: requestLog,
      response: createResponseLog(500),
      error: err.message,
    });
    res
      .status(500)
      .json({ status: 500, message: 'Failed to submit customer form' });
  }
};

// Admin views all submissions (protected)
export const getSubmissions = async (req: Request, res: Response) => {
  const requestLog = createRequestLog(req);

  try {
    const submissions = await Customer.find().sort({ createdAt: -1 });
    const status = 200;
    logger.info('List customer submissions', {
      request: requestLog,
      response: createResponseLog(status, { count: submissions.length }),
    });
    res.status(status).json({ status, data: submissions });
  } catch (err: any) {
    logger.error('List customer submissions failed', {
      request: requestLog,
      response: createResponseLog(500),
      error: err.message,
    });
    res.status(500).json({ status: 500, message: 'Failed to fetch submissions' });
  }
};