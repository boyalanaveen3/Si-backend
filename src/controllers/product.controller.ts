import Product from "../models/product";
import { Request, Response } from "express";
import {
  createRequestLog,
  createResponseLog,
  getLogger,
} from "../utils/logger";

const logger = getLogger("product");

export const createProduct = async (req: Request, res: Response) => {
  const requestLog = createRequestLog(req, { includeBody: true });

  try {
    const product = await Product.create(req.body);
    const status = 201;
    logger.info("Create product", {
      request: requestLog,
      response: createResponseLog(status, { id: product.id }),
    });
    res.status(status).json({ status, data: product });
  } catch (err: any) {
    logger.error("Create product failed", {
      request: requestLog,
      response: createResponseLog(500),
      error: err.message,
    });
    res.status(500).json({ status: 500, message: "Failed to create product" });
  }
};

export const getProducts = async (req: Request, res: Response) => {
  const requestLog = createRequestLog(req);

  try {
    const products = await Product.find({});
    const status = 200;
    logger.info("List products", {
      request: requestLog,
      response: createResponseLog(status, { count: products.length }),
    });
    res.status(status).json({ status, data: products });
  } catch (err: any) {
    logger.error("List products failed", {
      request: requestLog,
      response: createResponseLog(500),
      error: err.message,
    });
    res.status(500).json({ status: 500, message: "Failed to fetch products" });
  }
};

export const updateProduct = async (req: Request, res: Response) => {
  const { pid } = req.params;
  const requestLog = createRequestLog(req, { includeBody: true });

  if (!pid) {
    logger.warn("Update product missing pid", {
      request: requestLog,
      response: createResponseLog(400),
    });
    return res.status(400).json({ status: 400, message: "pid is required" });
  }

  try {
    const product = await Product.findOneAndUpdate({ pid }, req.body, {
      new: true,
    });

    if (!product) {
      logger.warn("Update product not found", {
        request: requestLog,
        response: createResponseLog(404),
      });
      return res.status(404).json({ status: 404, message: "Product not found" });
    }

    const status = 200;
    logger.info("Update product", {
      request: requestLog,
      response: createResponseLog(status, { id: product.id }),
    });
    res.status(status).json({ status, data: product });
  } catch (err: any) {
    logger.error("Update product failed", {
      request: requestLog,
      response: createResponseLog(500),
      error: err.message,
    });
    res.status(500).json({ status: 500, message: "Failed to update product" });
  }
};
