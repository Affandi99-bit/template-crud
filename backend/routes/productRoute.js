import express from "express";
import {
  create,
  getAll,
  getAvailable,
  getById,
  update,
  deleteProduct,
  uploadImages,
} from "../controller/productController.js";
import multer from "multer";

const route = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

// Get all products
route.get("/", getAll);

// Get available products only
route.get("/available", getAvailable);

// Get single product
route.get("/:id", getById);

// Create new product
route.post("/", create);

// Update product
route.put("/:id", update);

// Delete product
route.delete("/:id", deleteProduct);

// Upload images
route.post("/:id/images", upload.array("images", 10), uploadImages);

export default route;
