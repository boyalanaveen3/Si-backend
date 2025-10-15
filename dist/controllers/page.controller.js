"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.upsertPage = exports.getPage = void 0;
const Page_model_1 = __importDefault(require("../models/Page.model"));
const logger_1 = require("../utils/logger");
const logger = (0, logger_1.getLogger)('page');
const getPage = async (req, res) => {
    const requestLog = (0, logger_1.createRequestLog)(req);
    try {
        const slug = req.params.slug;
        const page = await Page_model_1.default.findOne({ slug });
        if (!page) {
            logger.warn('Page not found', {
                request: requestLog,
                response: (0, logger_1.createResponseLog)(404),
            });
            return res.status(404).json({ status: 404, message: 'Not found' });
        }
        const status = 200;
        logger.info('Get page', {
            request: requestLog,
            response: (0, logger_1.createResponseLog)(status, { id: page.id }),
        });
        res.status(status).json({ status, data: page });
    }
    catch (err) {
        logger.error('Get page failed', {
            request: requestLog,
            response: (0, logger_1.createResponseLog)(500),
            error: err.message,
        });
        res.status(500).json({ status: 500, message: 'Failed to fetch page' });
    }
};
exports.getPage = getPage;
const upsertPage = async (req, res) => {
    const requestLog = (0, logger_1.createRequestLog)(req, { includeBody: true });
    try {
        const slug = req.params.slug;
        const page = await Page_model_1.default.findOneAndUpdate({ slug }, req.body, { upsert: true, new: true });
        const status = 200;
        logger.info('Upsert page', {
            request: requestLog,
            response: (0, logger_1.createResponseLog)(status, { id: page?.id }),
        });
        res.status(status).json({ status, data: page });
    }
    catch (err) {
        logger.error('Upsert page failed', {
            request: requestLog,
            response: (0, logger_1.createResponseLog)(500),
            error: err.message,
        });
        res.status(500).json({ status: 500, message: 'Failed to update page' });
    }
};
exports.upsertPage = upsertPage;
//# sourceMappingURL=page.controller.js.map