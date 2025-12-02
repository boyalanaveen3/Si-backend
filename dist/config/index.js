"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const getEnv = (key, fallback) => {
    const value = process.env[key] || fallback;
    if (!value) {
        throw new Error(` Missing environment variable: ${key}`);
    }
    return value;
};
exports.default = {
    mongoUri: getEnv("MONGO_URI"),
    jwtSecret: getEnv("JWT_SECRET"),
};
//# sourceMappingURL=index.js.map