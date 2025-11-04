import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.model";
import config from "../config";
import {
  createRequestLog,
  createResponseLog,
  getLogger,
} from '../utils/logger';

const logger = getLogger('auth');

export const register = async (req: Request, res: Response) => {
  const requestLog = createRequestLog(req, {
    includeBody: true,
    redactFields: ['password'],
  });

  try {
    const { email, password } = req.body;
    const existing = await User.findOne({ email });
    if (existing) {
      logger.warn('Register failed: already exists', {request: requestLog,response: createResponseLog(400), });
      return res.status(400).json({ message: 'Already exists' });
    }

    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ email, password: hash });
    const status = 201;
    logger.info('Register success', { request: requestLog,response: createResponseLog(status, { id: user._id }),});
    res.status(status).json({ message: 'ok', data: { id: user._id } });
  } catch (err: any) {
    logger.error('Register failed', {
      request: requestLog, response: createResponseLog(500), error: err.message,});
    res.status(500).json({ message: 'Registration failed' });
  }
};

export const login = async (req: Request, res: Response) => {
  const requestLog = createRequestLog(req, {
    includeBody: true,
    redactFields: ['password'],
  });

  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      logger.warn('Login failed: user not found', { request: requestLog,response: createResponseLog(401)});
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
      logger.warn('Login failed: invalid password', { request: requestLog,response: createResponseLog(401)});
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ sub: user._id, role: user.role }, config.jwtSecret, { expiresIn: '7d' });
    logger.info('Login success', { request: requestLog, response: createResponseLog(200), });
    res.json({ token });
  } catch (err: any) {
    logger.error('Login failed', {
      request: requestLog,response: createResponseLog(500),error: err.message,});
    res.status(500).json({ message: 'Authentication failed' });
  }
};
