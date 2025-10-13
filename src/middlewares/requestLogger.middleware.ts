import { Request, Response, NextFunction } from 'express';
import logger from '../utils/logger';

const requestLogger = (req: Request, res: Response, next: NextFunction) => {
  const start = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - start;
    const logPayload = {
      timestamp: new Date().toISOString(),
      method: req.method,
      url: req.originalUrl,
      status: res.statusCode,
      duration,
      headers: req.headers,
      body: req.body,
      query: req.query,
    };

    logger.info('HTTP request completed', logPayload);
  });

  next();
};

export default requestLogger;
