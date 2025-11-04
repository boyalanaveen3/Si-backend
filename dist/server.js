"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const config_1 = __importDefault(require("./config"));
const mongoose_1 = require("./db/mongoose");
const start = async () => {
    try {
        await (0, mongoose_1.connectDB)();
        // Railway gives dynamic port; fallback to 4000 for local
        const PORT = process.env.PORT || config_1.default.port || 4000;
        // Listen on all network interfaces (important for Railway)
        app_1.default.listen(PORT, '0.0.0.0', () => {
            console.log(`Server running on port ${PORT}`);
        });
    }
    catch (err) {
        console.error(' Failed to start the server:', err);
        process.exit(1);
    }
};
start();
//# sourceMappingURL=server.js.map