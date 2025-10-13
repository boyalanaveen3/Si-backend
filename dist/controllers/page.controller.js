"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.upsertPage = exports.getPage = void 0;
const Page_model_1 = __importDefault(require("../models/Page.model"));
const getPage = async (req, res) => {
    const slug = req.params.slug;
    const page = await Page_model_1.default.findOne({ slug });
    if (!page)
        return res.status(404).json({ status: 404, message: 'Not found' });
    res.json({ status: 200, data: page });
};
exports.getPage = getPage;
const upsertPage = async (req, res) => {
    const slug = req.params.slug;
    const payload = req.body;
    const page = await Page_model_1.default.findOneAndUpdate({ slug }, payload, { upsert: true, new: true });
    res.json({ status: 200, data: page });
};
exports.upsertPage = upsertPage;
//# sourceMappingURL=page.controller.js.map