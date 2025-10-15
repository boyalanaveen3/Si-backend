"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const BlogSchema = new mongoose_1.Schema({
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    summary: { type: String },
    content: { type: String, required: true },
    author: { type: String },
    category: { type: String, required: true },
    image: { type: String, required: true },
    published: { type: Boolean, default: true },
    bid: { type: String, required: true, unique: true },
}, { timestamps: true });
exports.default = (0, mongoose_1.model)('Blog', BlogSchema);
//# sourceMappingURL=Blog.model.js.map