"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteBlog = exports.updateBlog = exports.createBlog = exports.getBlog = exports.listBlogs = void 0;
const Blog_model_1 = __importDefault(require("../models/Blog.model"));
const logger_1 = require("../utils/logger");
const logger = (0, logger_1.getLogger)('blog');
const listBlogs = async (req, res) => {
    const requestLog = (0, logger_1.createRequestLog)(req);
    try {
        const q = req.query.q;
        const filter = { published: true };
        if (q)
            filter.$text = { $search: q };
        const blogs = await Blog_model_1.default.find(filter).sort({ createdAt: -1 }).limit(50);
        const status = 200;
        logger.info('List blogs', {
            request: requestLog,
            response: (0, logger_1.createResponseLog)(status, { count: blogs.length }),
        });
        res.status(status).json({ status, data: blogs });
    }
    catch (err) {
        logger.error('List blogs failed', {
            request: requestLog,
            response: (0, logger_1.createResponseLog)(500),
            error: err.message,
        });
        res.status(500).json({ status: 500, message: 'Failed to fetch blogs' });
    }
};
exports.listBlogs = listBlogs;
const getBlog = async (req, res) => {
    const requestLog = (0, logger_1.createRequestLog)(req);
    try {
        const slug = req.params.slug;
        const blog = await Blog_model_1.default.findOne({ slug });
        if (!blog) {
            logger.warn('Blog not found', {
                request: requestLog,
                response: (0, logger_1.createResponseLog)(404),
            });
            return res.status(404).json({ status: 404, message: 'Not found' });
        }
        const status = 200;
        logger.info('Get blog', {
            request: requestLog,
            response: (0, logger_1.createResponseLog)(status, { id: blog.id }),
        });
        res.status(status).json({ status, data: blog });
    }
    catch (err) {
        logger.error('Get blog failed', {
            request: requestLog,
            response: (0, logger_1.createResponseLog)(500),
            error: err.message,
        });
        res.status(500).json({ status: 500, message: 'Failed to fetch blog' });
    }
};
exports.getBlog = getBlog;
const createBlog = async (req, res) => {
    const requestLog = (0, logger_1.createRequestLog)(req, { includeBody: true });
    try {
        const blog = await Blog_model_1.default.create(req.body);
        const status = 201;
        logger.info('Create blog', {
            request: requestLog,
            response: (0, logger_1.createResponseLog)(status, { id: blog.id }),
        });
        res.status(status).json({ status, data: blog });
    }
    catch (err) {
        logger.error('Create blog failed', {
            request: requestLog,
            response: (0, logger_1.createResponseLog)(500),
            error: err.message,
        });
        res.status(500).json({ status: 500, message: 'Failed to create blog' });
    }
};
exports.createBlog = createBlog;
const updateBlog = async (req, res) => {
    const { slug } = req.params;
    const requestLog = (0, logger_1.createRequestLog)(req, { includeBody: true });
    if (!slug) {
        logger.warn('Update blog missing slug', {
            request: requestLog,
            response: (0, logger_1.createResponseLog)(400),
        });
        return res.status(400).json({ status: 400, message: 'slug is required' });
    }
    try {
        const blog = await Blog_model_1.default.findOneAndUpdate({ slug }, req.body, { new: true });
        if (!blog) {
            logger.warn('Update blog not found', {
                request: requestLog,
                response: (0, logger_1.createResponseLog)(404),
            });
            return res.status(404).json({ status: 404, message: 'Not found' });
        }
        const status = 200;
        logger.info('Update blog', {
            request: requestLog,
            response: (0, logger_1.createResponseLog)(status, { id: blog.id }),
        });
        res.status(status).json({ status, data: blog });
    }
    catch (err) {
        logger.error('Update blog failed', {
            request: requestLog,
            response: (0, logger_1.createResponseLog)(500),
            error: err.message,
        });
        res.status(500).json({ status: 500, message: 'Failed to update blog' });
    }
};
exports.updateBlog = updateBlog;
const deleteBlog = async (req, res) => {
    const requestLog = (0, logger_1.createRequestLog)(req);
    try {
        const { id } = req.params;
        await Blog_model_1.default.findByIdAndDelete(id);
        const status = 200;
        logger.info('Delete blog', {
            request: requestLog,
            response: (0, logger_1.createResponseLog)(status, { id }),
        });
        res.status(status).json({ status, message: 'Deleted' });
    }
    catch (err) {
        logger.error('Delete blog failed', {
            request: requestLog,
            response: (0, logger_1.createResponseLog)(500),
            error: err.message,
        });
        res.status(500).json({ status: 500, message: 'Failed to delete blog' });
    }
};
exports.deleteBlog = deleteBlog;
//# sourceMappingURL=blog.controller.js.map