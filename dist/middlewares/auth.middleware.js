"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_1 = __importDefault(require("../config"));
exports.default = (req, res, next) => {
    const h = req.headers.authorization;
    if (!h)
        return res.status(401).json({ message: 'No token' });
    const token = h.replace(/^Bearer\s+/i, '');
    try {
        const payload = jsonwebtoken_1.default.verify(token, config_1.default.jwtSecret);
        req.user = payload;
        next();
    }
    catch (err) {
        res.status(401).json({ message: 'Invalid token' });
    }
};
//# sourceMappingURL=auth.middleware.js.map