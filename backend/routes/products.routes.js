import { Router } from "express";
import { verifyToken } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";
import {
  listProductCategories, listProductsByCategory, getProduct,
  createCategory, updateCategory, deleteCategory
} from "../controllers/product.controller.js";
import {
  createProduct, updateProduct, deleteProduct
} from "../controllers/product.item.controller.js";

const r = Router();

// public
r.get("/categories", listProductCategories);
r.get("/category/:slug/items", listProductsByCategory);
r.get("/:slug", getProduct);

// admin: categories
r.post("/categories", verifyToken, createCategory);
r.put("/categories/:id", verifyToken, updateCategory);
r.delete("/categories/:id", verifyToken, deleteCategory);

// admin: items
r.post("/", verifyToken, upload.single("cover_image"), createProduct);
r.put("/:id", verifyToken, upload.single("cover_image"), updateProduct);
r.delete("/:id", verifyToken, deleteProduct);

export default r;
