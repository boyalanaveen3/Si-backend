"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const config_1 = __importDefault(require("./config"));
const mongoose_1 = require("./db/mongoose");
const logger_1 = __importDefault(require("./utils/logger"));
const start = async () => {
    await (0, mongoose_1.connectDB)();
    app_1.default.listen(config_1.default.port, () => {
        logger_1.default.info(`Server listening on port ${config_1.default.port}`);
    });
};
start().catch(err => {
    logger_1.default.error('Failed to start', err);
});
//# sourceMappingURL=server.js.map