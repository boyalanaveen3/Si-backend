"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.register = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const User_model_1 = __importDefault(require("../models/User.model"));
const config_1 = __importDefault(require("../config"));
const logger_1 = require("../utils/logger");
const logger = (0, logger_1.getLogger)('auth');
const register = async (req, res) => {
    const requestLog = (0, logger_1.createRequestLog)(req, {
        includeBody: true,
        redactFields: ['password'],
    });
    try {
        const { email, password } = req.body;
        const existing = await User_model_1.default.findOne({ email });
        if (existing) {
            logger.warn('Register failed: already exists', { request: requestLog, response: (0, logger_1.createResponseLog)(400), });
            return res.status(400).json({ message: 'Already exists' });
        }
        const hash = await bcrypt_1.default.hash(password, 10);
        const user = await User_model_1.default.create({ email, password: hash });
        const status = 201;
        logger.info('Register success', { request: requestLog, response: (0, logger_1.createResponseLog)(status, { id: user._id }), });
        res.status(status).json({ message: 'ok', data: { id: user._id } });
    }
    catch (err) {
        logger.error('Register failed', {
            request: requestLog, response: (0, logger_1.createResponseLog)(500), error: err.message,
        });
        res.status(500).json({ message: 'Registration failed' });
    }
};
exports.register = register;
const login = async (req, res) => {
    const requestLog = (0, logger_1.createRequestLog)(req, {
        includeBody: true,
        redactFields: ['password'],
    });
    try {
        const { email, password } = req.body;
        const user = await User_model_1.default.findOne({ email });
        if (!user) {
            logger.warn('Login failed: user not found', { request: requestLog, response: (0, logger_1.createResponseLog)(401) });
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        const ok = await bcrypt_1.default.compare(password, user.password);
        if (!ok) {
            logger.warn('Login failed: invalid password', { request: requestLog, response: (0, logger_1.createResponseLog)(401) });
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        const token = jsonwebtoken_1.default.sign({ sub: user._id, role: user.role }, config_1.default.jwtSecret, { expiresIn: '7d' });
        logger.info('Login success', { request: requestLog, response: (0, logger_1.createResponseLog)(200), });
        res.json({ token });
    }
    catch (err) {
        logger.error('Login failed', {
            request: requestLog, response: (0, logger_1.createResponseLog)(500), error: err.message,
        });
        res.status(500).json({ message: 'Authentication failed' });
    }
};
exports.login = login;
//# sourceMappingURL=auth.controller.js.map