"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteBlog = exports.updateBlog = exports.createBlog = exports.getBlog = exports.listBlogs = void 0;
const Blog_model_1 = __importDefault(require("../models/Blog.model"));
const listBlogs = async (req, res) => {
    const q = req.query.q;
    const filter = { published: true };
    if (q)
        filter.$text = { $search: q };
    const blogs = await Blog_model_1.default.find(filter).sort({ createdAt: -1 }).limit(50);
    res.json({ status: 200, data: blogs });
};
exports.listBlogs = listBlogs;
const getBlog = async (req, res) => {
    const blog = await Blog_model_1.default.findOne({ slug: req.params.slug });
    if (!blog)
        return res.status(404).json({ status: 404, message: 'Not found' });
    res.json({ status: 200, data: blog });
};
exports.getBlog = getBlog;
const createBlog = async (req, res) => {
    const body = req.body;
    const blog = await Blog_model_1.default.create(body);
    res.status(201).json({ status: 201, data: blog });
};
exports.createBlog = createBlog;
const updateBlog = async (req, res) => {
    const { bid } = req.params;
    if (!bid) {
        return res.status(400).json({ status: 400, message: 'bid is required' });
    }
    try {
        const blog = await Blog_model_1.default.findOneAndUpdate({ bid }, req.body, { new: true });
        if (!blog) {
            return res.status(404).json({ status: 404, message: 'Not found' });
        }
        res.json({ status: 200, data: blog });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ status: 500, message: err.message });
    }
};
exports.updateBlog = updateBlog;
const deleteBlog = async (req, res) => {
    await Blog_model_1.default.findByIdAndDelete(req.params.id);
    res.json({ status: 200, message: 'Deleted' });
};
exports.deleteBlog = deleteBlog;
//# sourceMappingURL=blog.controller.js.map