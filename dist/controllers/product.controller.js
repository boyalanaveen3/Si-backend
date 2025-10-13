"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateProduct = exports.getProducts = exports.createProduct = void 0;
const product_1 = __importDefault(require("../models/product"));
const createProduct = async (req, res) => {
    try {
        const body = req.body;
        const Products = await product_1.default.create(body);
        res.status(201).json({ status: 201, data: Products });
    }
    catch (err) {
        res.status(500).json({ status: 500, message: err.message });
    }
};
exports.createProduct = createProduct;
const getProducts = async (_req, res) => {
    try {
        const products = await product_1.default.find({});
        res.json({ status: 200, data: products });
    }
    catch (err) {
        res.status(500).json({ status: 500, message: err.message });
    }
};
exports.getProducts = getProducts;
const updateProduct = async (req, res) => {
    const pid = req.query.pid;
    try {
        const product = await product_1.default.findByIdAndUpdate({ pid }, req.body);
        if (!product) {
            res.status(401).json({ status: 401, message: "product was not found " });
        }
        res.status(201).json({ data: product });
    }
    catch (err) {
        res.status(500).json({ status: 500, message: err.message });
    }
};
exports.updateProduct = updateProduct;
//# sourceMappingURL=product.controller.js.map