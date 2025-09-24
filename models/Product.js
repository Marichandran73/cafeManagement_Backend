import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },
    category: { 
      type: String, 
      enum: ["Hot Coffee", "Cold Coffee", "Cup Coffee", "Beverages", "Desserts"], 
      default: "Cold Coffee" 
    }, 
    image: { type: String },
    available: { type: Boolean, default: true },
  },
  { timestamps: true } 
);

export default mongoose.model("Product", productSchema);
