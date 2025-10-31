"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDB = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const config_1 = __importDefault(require("../config"));
const connectDB = async () => {
    try {
        const mongoUri = config_1.default.mongoUri;
        console.log('Connecting to MongoDB host:', new URL(mongoUri).host);
        await mongoose_1.default.connect(mongoUri, {
            tls: true,
            tlsAllowInvalidCertificates: false,
        });
        console.log('MongoDB connected');
    }
    catch (err) {
        console.error('MongoDB connection error', err);
        process.exit(1);
    }
};
exports.connectDB = connectDB;
//# sourceMappingURL=mongoose.js.map