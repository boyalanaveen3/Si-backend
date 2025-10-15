"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateProduct = exports.getProducts = exports.createProduct = void 0;
const product_1 = __importDefault(require("../models/product"));
const logger_1 = require("../utils/logger");
const logger = (0, logger_1.getLogger)("product");
const createProduct = async (req, res) => {
    const requestLog = (0, logger_1.createRequestLog)(req, { includeBody: true });
    try {
        const product = await product_1.default.create(req.body);
        const status = 201;
        logger.info("Create product", {
            request: requestLog,
            response: (0, logger_1.createResponseLog)(status, { id: product.id }),
        });
        res.status(status).json({ status, data: product });
    }
    catch (err) {
        logger.error("Create product failed", {
            request: requestLog,
            response: (0, logger_1.createResponseLog)(500),
            error: err.message,
        });
        res.status(500).json({ status: 500, message: "Failed to create product" });
    }
};
exports.createProduct = createProduct;
const getProducts = async (req, res) => {
    const requestLog = (0, logger_1.createRequestLog)(req);
    try {
        const products = await product_1.default.find({});
        const status = 200;
        logger.info("List products", {
            request: requestLog,
            response: (0, logger_1.createResponseLog)(status, { count: products.length }),
        });
        res.status(status).json({ status, data: products });
    }
    catch (err) {
        logger.error("List products failed", {
            request: requestLog,
            response: (0, logger_1.createResponseLog)(500),
            error: err.message,
        });
        res.status(500).json({ status: 500, message: "Failed to fetch products" });
    }
};
exports.getProducts = getProducts;
const updateProduct = async (req, res) => {
    const { pid } = req.params;
    const requestLog = (0, logger_1.createRequestLog)(req, { includeBody: true });
    if (!pid) {
        logger.warn("Update product missing pid", {
            request: requestLog,
            response: (0, logger_1.createResponseLog)(400),
        });
        return res.status(400).json({ status: 400, message: "pid is required" });
    }
    try {
        const product = await product_1.default.findOneAndUpdate({ pid }, req.body, {
            new: true,
        });
        if (!product) {
            logger.warn("Update product not found", {
                request: requestLog,
                response: (0, logger_1.createResponseLog)(404),
            });
            return res.status(404).json({ status: 404, message: "Product not found" });
        }
        const status = 200;
        logger.info("Update product", {
            request: requestLog,
            response: (0, logger_1.createResponseLog)(status, { id: product.id }),
        });
        res.status(status).json({ status, data: product });
    }
    catch (err) {
        logger.error("Update product failed", {
            request: requestLog,
            response: (0, logger_1.createResponseLog)(500),
            error: err.message,
        });
        res.status(500).json({ status: 500, message: "Failed to update product" });
    }
};
exports.updateProduct = updateProduct;
//# sourceMappingURL=product.controller.js.map