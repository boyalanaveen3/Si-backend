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
        throw new Error(`❌ Missing environment variable: ${key}`);
    }
    return value;
};
exports.default = {
    port: Number(process.env.PORT) || 4000,
    mongoUri: getEnv("MONGO_URI"),
    jwtSecret: getEnv("JWT_SECRET"),
    email: {
        host: getEnv("EMAIL_HOST", "smtp.gmail.com"),
        port: Number(process.env.EMAIL_PORT) || 587,
        user: getEnv("EMAIL_USER", process.env.EMAIL_FROM),
        pass: getEnv("EMAIL_PASS"),
        from: getEnv("EMAIL_FROM"),
    },
};
//# sourceMappingURL=index.js.map