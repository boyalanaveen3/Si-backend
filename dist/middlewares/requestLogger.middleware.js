"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const logger_1 = __importDefault(require("../utils/logger"));
const requestLogger = (req, res, next) => {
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
        logger_1.default.info('HTTP request completed', logPayload);
    });
    next();
};
exports.default = requestLogger;
//# sourceMappingURL=requestLogger.middleware.js.map