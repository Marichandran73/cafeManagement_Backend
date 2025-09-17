import express from "express";
import {
  placeOrder, getMyOrders, cancelOrder, getOrderById, getAllOrders
} from "../controllers/orderController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, placeOrder);
router.get("/myorders", protect, getMyOrders);
router.get("/:id", protect, getOrderById);
router.put("/:id/cancel", protect, cancelOrder);

// admin-only
router.get("/", protect, adminOnly, getAllOrders);

export default router;
