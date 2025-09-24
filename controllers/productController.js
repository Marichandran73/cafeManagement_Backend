import Product from "../models/Product.js";
import multer from "multer";
import path from "path"; 

// File Upload Configuration
const Storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "Public/uploads"); 
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

export const Upload = multer({ storage: Storage });

export const createProduct = async (req, res) => {
  try {
    const { name, description, price, category, available } = req.body;

    let ProductImage = null;
    if (req.file) {
      ProductImage = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
    }
    // Create new product
    const product = new Product({
      name,
      description,
      price,
      category,
      image: ProductImage,
      available,
    });

    await product.save();

    res.status(201).json({
      success: true,
      message: "Product added successfully",
      product,
    });
  } catch (error) {
    console.error("Error saving product:", error);
    res.status(500).json({
      success: false,
      message: "Error saving product",
      error: error.message,
    });
  }
};

// Get all products
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });

    if (products.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No Products Found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Successfully fetched the data",
      products,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

// Get single product
export const getProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
};

// Update product (admin)
export const updateProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found" });

  const { name, description, price, category, available } = req.body;
  if (req.file) product.image = `/uploads/${req.file.filename}`;
  product.name = name ?? product.name;
  product.description = description ?? product.description;
  product.price = price ?? product.price;
  product.category = category ?? product.category;
  product.available = available ?? product.available;

  const updated = await product.save();
  res.json(updated);
};

// Delete product (admin)
 export const deleteProduct = async (req, res) => {
  try {
    const productId = req.params.id; 
    console.log("frontend id",productId);
    if (!productId) {
      return res.status(400).json({
        success:false,
         message: "Invalid product ID" });
    }
    await Product.findByIdAndDelete(productId);
    res.status(200).json({ 
      success:true,
      message: "Product deleted successfully",
      productId
     });
  } catch (error) {
    res.status(500).json({
      success:false,
       message: "Error deleting product", error });
  }
};

