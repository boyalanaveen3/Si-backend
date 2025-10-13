"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const logger_1 = __importDefault(require("../utils/logger"));
exports.default = (err, _req, res, _next) => {
    logger_1.default.error(err);
    res.status(err.status || 500).json({ message: err.message || 'Server error' });
};
//# sourceMappingURL=error.middleware.js.map