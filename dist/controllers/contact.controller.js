"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.listContacts = exports.submitContact = void 0;
const Contact_model_1 = __importDefault(require("../models/Contact.model"));
const logger_1 = require("../utils/logger");
const logger = (0, logger_1.getLogger)('contact');
const submitContact = async (req, res) => {
    const requestLog = (0, logger_1.createRequestLog)(req, { includeBody: true });
    try {
        const payload = req.body;
        const contact = await Contact_model_1.default.create(payload);
        const status = 201;
        logger.info('Submit contact', {
            request: requestLog,
            response: (0, logger_1.createResponseLog)(status, { id: contact.id }),
        });
        res.status(status).json({ status, data: contact });
    }
    catch (err) {
        logger.error('Submit contact failed', {
            request: requestLog,
            response: (0, logger_1.createResponseLog)(500),
            error: err.message,
        });
        res.status(500).json({ status: 500, message: 'Failed to submit contact' });
    }
};
exports.submitContact = submitContact;
const listContacts = async (_req, res) => {
    const requestLog = (0, logger_1.createRequestLog)(_req);
    try {
        const contacts = await Contact_model_1.default.find().sort({ createdAt: -1 }).limit(100);
        const status = 200;
        logger.info('List contacts', {
            request: requestLog,
            response: (0, logger_1.createResponseLog)(status, { count: contacts.length }),
        });
        res.status(status).json({ status, data: contacts });
    }
    catch (err) {
        logger.error('List contacts failed', {
            request: requestLog,
            response: (0, logger_1.createResponseLog)(500),
            error: err.message,
        });
        res.status(500).json({ status: 500, message: 'Failed to fetch contacts' });
    }
};
exports.listContacts = listContacts;
//# sourceMappingURL=contact.controller.js.map