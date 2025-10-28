"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSubmissions = exports.submitForm = void 0;
const Customer_model_1 = __importDefault(require("../models/Customer.model"));
const email_1 = require("../utils/email");
const logger_1 = require("../utils/logger");
const logger = (0, logger_1.getLogger)('customer');
// User submits form (public)
const submitForm = async (req, res) => {
    const requestLog = (0, logger_1.createRequestLog)(req, { includeBody: true });
    try {
        const customer = await Customer_model_1.default.create(req.body);
        // Send email to admin
        try {
            await (0, email_1.sendContactFormEmail)(req.body);
        }
        catch (emailErr) {
            logger.warn('Failed to send email notification', { error: emailErr.message });
        }
        const status = 201;
        logger.info('Submit customer form', {
            request: requestLog,
            response: (0, logger_1.createResponseLog)(status, { id: customer.id }),
        });
        res
            .status(status)
            .json({ status, message: 'Form submitted successfully', data: customer });
    }
    catch (err) {
        logger.error('Submit customer form failed', {
            request: requestLog,
            response: (0, logger_1.createResponseLog)(500),
            error: err.message,
        });
        res
            .status(500)
            .json({ status: 500, message: 'Failed to submit customer form' });
    }
};
exports.submitForm = submitForm;
// Admin views all submissions (protected)
const getSubmissions = async (req, res) => {
    const requestLog = (0, logger_1.createRequestLog)(req);
    try {
        const submissions = await Customer_model_1.default.find().sort({ createdAt: -1 });
        const status = 200;
        logger.info('List customer submissions', {
            request: requestLog,
            response: (0, logger_1.createResponseLog)(status, { count: submissions.length }),
        });
        res.status(status).json({ status, data: submissions });
    }
    catch (err) {
        logger.error('List customer submissions failed', {
            request: requestLog,
            response: (0, logger_1.createResponseLog)(500),
            error: err.message,
        });
        res.status(500).json({ status: 500, message: 'Failed to fetch submissions' });
    }
};
exports.getSubmissions = getSubmissions;
//# sourceMappingURL=customer.controller.js.map