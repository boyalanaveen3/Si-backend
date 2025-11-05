"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const mongoose_1 = require("./db/mongoose");
const start = async () => {
    try {
        await (0, mongoose_1.connectDB)();
        const PORT = process.env.PORT || 4000;
        app_1.default.listen(PORT, '0.0.0.0', () => {
            console.log(`Server running on port ${PORT}`);
        });
    }
    catch (err) {
        console.error('❌ Failed to start the server:', err);
        process.exit(1);
    }
};
start();
//# sourceMappingURL=server.js.map