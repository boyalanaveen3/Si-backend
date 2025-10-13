import express from "express";
import {
  createProduct,
  getProducts,
  updateProduct,
  //deleteProduct,
} from "../controllers/product.controller";

const router = express.Router();

// CRUD routes
router.post("/", createProduct);             // Create product
router.get("/", getProducts);               // Get all products
// router.get("/:pid", getProduct);            // Get single product
router.put("/:pid", updateProduct);         // Update product
// router.delete("/:pid", deleteProduct);      // Delete product

export default router;
