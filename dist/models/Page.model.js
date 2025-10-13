"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const PageSchema = new mongoose_1.Schema({
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    content: { type: String, default: '' },
    meta: { type: mongoose_1.Schema.Types.Mixed, default: {} },
}, { timestamps: true });
exports.default = (0, mongoose_1.model)('Page', PageSchema);
//# sourceMappingURL=Page.model.js.map