import Order from "../models/Order.js";
import Product from "../models/Product.js";

// Create order (user)
export const placeOrder = async (req, res) => {
  const { items, paymentMethod } = req.body;
  if (!items || items.length === 0) return res.status(400).json({ message: "No items" });

  // compute total with product price sanity check
  let totalPrice = 0;
  const itemsWithPrice = [];
  for (const it of items) {
    const p = await Product.findById(it.product);
    if (!p) return res.status(404).json({ message: `Product ${it.product} not found` });
    itemsWithPrice.push({
      product: p._id,
      name: p.name,
      price: p.price,
      quantity: it.quantity
    });
    totalPrice += p.price * it.quantity;
  }

  const order = await Order.create({
    user: req.user._id,
    items: itemsWithPrice,
    totalPrice,
    paymentMethod
  });
  res.status(201).json(order);
};

// Get orders for current user
export const getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).populate("items.product").sort({ createdAt: -1 });
  res.json(orders);
};

// Admin: get all orders
export const getAllOrders = async (req, res) => {
  const orders = await Order.find().populate("user", "name email").sort({ createdAt: -1 });
  res.json(orders);
};

// Cancel order (user)
export const cancelOrder = async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ message: "Order not found" });
  if (!order.user.equals(req.user._id) && req.user.role !== "admin") {
    return res.status(403).json({ message: "Not allowed" });
  }
  if (order.status === "completed") return res.status(400).json({ message: "Cannot cancel completed order" });
  order.status = "cancelled";
  order.cancelledReason = req.body.reason ?? "Cancelled by user";
  await order.save();
  res.json({ message: "Order cancelled", order });
};

// Get single order (for bill)
export const getOrderById = async (req, res) => {
  const order = await Order.findById(req.params.id).populate("user", "name email").populate("items.product");
  if (!order) return res.status(404).json({ message: "Order not found" });
  // check access
  if (!order.user._id.equals(req.user._id) && req.user.role !== "admin") {
    return res.status(403).json({ message: "Not allowed" });
  }
  res.json(order);
};
