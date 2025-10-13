"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const product_controller_1 = require("../controllers/product.controller");
const router = express_1.default.Router();
// CRUD routes
router.post("/", product_controller_1.createProduct); // Create product
router.get("/", product_controller_1.getProducts); // Get all products
// router.get("/:pid", getProduct);            // Get single product
router.put("/:pid", product_controller_1.updateProduct); // Update product
// router.delete("/:pid", deleteProduct);      // Delete product
exports.default = router;
//# sourceMappingURL=product.routes.js.map