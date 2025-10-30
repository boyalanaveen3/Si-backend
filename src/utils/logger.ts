import fs from 'fs';
import path from 'path';
import winston from 'winston';
import { Request } from 'express';

const logDirectory = path.resolve(__dirname, '../../../logs');

if (!fs.existsSync(logDirectory)) {
  fs.mkdirSync(logDirectory, { recursive: true });
}

const loggers: Record<string, winston.Logger> = {};

const createLoggerInstance = (name: string) => {
  const filename = `${name.replace(/[^a-z0-9_-]/gi, '_').toLowerCase()}.log`;

  return winston.createLogger({
    level: 'info',
    format: winston.format.combine(
      winston.format.timestamp(),
      winston.format.json()
    ),
    defaultMeta: { logger: name },
    transports: [
      new winston.transports.Console({
        format: winston.format.combine(
          winston.format.colorize(),
          winston.format.simple()
        ),
      }),
      new winston.transports.File({ filename: path.join(logDirectory, filename) }),
    ],
  });
};

export const getLogger = (name: string) => {
  if (!loggers[name]) {
    loggers[name] = createLoggerInstance(name);
  }
  return loggers[name];
};

const defaultLogger = getLogger('app');

export default defaultLogger;

export interface RequestLogOptions {
  includeBody?: boolean;
  redactFields?: string[];
}

const redactValue = (value: unknown) => {
  if (Array.isArray(value)) {
    return value.map(() => '[REDACTED]');
  }
  if (value && typeof value === 'object') {
    return '[REDACTED_OBJECT]';
  }
  return '[REDACTED]';
};

export const createRequestLog = (req: Request, options: RequestLogOptions = {}) => {
  const { includeBody = false, redactFields = [] } = options;
  const base: Record<string, unknown> = {
    method: req.method,
    url: req.originalUrl,
    params: req.params,
    query: req.query,
    ip: req.ip,
  };

  if (includeBody && req.body && typeof req.body === 'object') {
    const bodyCopy = JSON.parse(JSON.stringify(req.body));
    redactFields.forEach(field => {
      if (Object.prototype.hasOwnProperty.call(bodyCopy, field)) {
        bodyCopy[field] = redactValue(bodyCopy[field]);
      }
    });
    base.body = bodyCopy;
  }

  return base;
};

export const createResponseLog = (status: number, meta?: Record<string, unknown>) => {
  return {
    status,
    ...(meta ? { meta } : {}),
  };
};
