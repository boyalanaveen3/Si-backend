"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSubmissions = exports.submitForm = void 0;
const Customer_model_1 = __importDefault(require("../models/Customer.model"));
// User submits form (public)
const submitForm = async (req, res) => {
    const customer = await Customer_model_1.default.create(req.body);
    res.status(201).json({ status: 201, message: 'Form submitted successfully', data: customer });
};
exports.submitForm = submitForm;
// Admin views all submissions (protected)
const getSubmissions = async (_req, res) => {
    const submissions = await Customer_model_1.default.find().sort({ createdAt: -1 });
    res.json({ status: 200, data: submissions });
};
exports.getSubmissions = getSubmissions;
//# sourceMappingURL=customer.controller.js.map