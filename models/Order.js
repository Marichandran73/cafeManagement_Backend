import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
  name: String,
  price: Number,
  quantity: Number
});

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  items: [orderItemSchema],
  totalPrice: { type: Number, required: true },
  paymentMethod: { type: String, enum: ["cash", "card", "upi"], default: "cash" },
  status: { type: String, enum: ["placed","preparing","completed","cancelled"], default: "placed" },
  cancelledReason: String
}, { timestamps: true });

export default mongoose.model("Order", orderSchema);
