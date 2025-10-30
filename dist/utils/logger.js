"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createResponseLog = exports.createRequestLog = exports.getLogger = void 0;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const winston_1 = __importDefault(require("winston"));
const logDirectory = path_1.default.resolve(__dirname, '../../../logs');
if (!fs_1.default.existsSync(logDirectory)) {
    fs_1.default.mkdirSync(logDirectory, { recursive: true });
}
const loggers = {};
const createLoggerInstance = (name) => {
    const filename = `${name.replace(/[^a-z0-9_-]/gi, '_').toLowerCase()}.log`;
    return winston_1.default.createLogger({
        level: 'info',
        format: winston_1.default.format.combine(winston_1.default.format.timestamp(), winston_1.default.format.json()),
        defaultMeta: { logger: name },
        transports: [
            new winston_1.default.transports.Console({
                format: winston_1.default.format.combine(winston_1.default.format.colorize(), winston_1.default.format.simple()),
            }),
            new winston_1.default.transports.File({ filename: path_1.default.join(logDirectory, filename) }),
        ],
    });
};
const getLogger = (name) => {
    if (!loggers[name]) {
        loggers[name] = createLoggerInstance(name);
    }
    return loggers[name];
};
exports.getLogger = getLogger;
const defaultLogger = (0, exports.getLogger)('app');
exports.default = defaultLogger;
const redactValue = (value) => {
    if (Array.isArray(value)) {
        return value.map(() => '[REDACTED]');
    }
    if (value && typeof value === 'object') {
        return '[REDACTED_OBJECT]';
    }
    return '[REDACTED]';
};
const createRequestLog = (req, options = {}) => {
    const { includeBody = false, redactFields = [] } = options;
    const base = {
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
exports.createRequestLog = createRequestLog;
const createResponseLog = (status, meta) => {
    return {
        status,
        ...(meta ? { meta } : {}),
    };
};
exports.createResponseLog = createResponseLog;
//# sourceMappingURL=logger.js.map