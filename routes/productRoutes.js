import express from "express";
import {
  createProduct, getProducts, getProduct, updateProduct, deleteProduct, Upload
} from "../controllers/productController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";


const router = express.Router();

router.get("/getAllProducts", getProducts);
router.get("/:id", getProduct);

// all admin routes protected
router.post(
  "/addProduct",
  protect,
  Upload.single("image"),
  createProduct
);
router.put("/:id", protect, adminOnly, Upload.single("image"), updateProduct);
router.delete("/deleteProduct/:id", protect, adminOnly, deleteProduct);

export default router;
