"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const config_1 = __importDefault(require("./config"));
const mongoose_1 = require("./db/mongoose");
const start = async () => {
    await (0, mongoose_1.connectDB)();
    const PORT = process.env.PORT || 4000;
    app_1.default.listen(PORT, () => {
        console.log(`Server running on port ${config_1.default.port}`);
    });
};
start().catch(err => {
    console.error('Failed to start', err);
});
//# sourceMappingURL=server.js.map