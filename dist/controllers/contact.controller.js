"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.listContacts = exports.submitContact = void 0;
const Contact_model_1 = __importDefault(require("../models/Contact.model"));
const submitContact = async (req, res) => {
    const c = await Contact_model_1.default.create(req.body);
    res.status(201).json({ status: 201, data: c });
};
exports.submitContact = submitContact;
const listContacts = async (_req, res) => {
    const contacts = await Contact_model_1.default.find().sort({ createdAt: -1 }).limit(100);
    res.json({ status: 200, data: contacts });
};
exports.listContacts = listContacts;
//# sourceMappingURL=contact.controller.js.map