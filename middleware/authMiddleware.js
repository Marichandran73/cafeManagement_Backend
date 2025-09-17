import jwt from "jsonwebtoken";
import User from "../models/User.js";

// Protect routes (requires login)
export const protect = async (req, res, next) => {
  let token;

  const authHeader = req.headers.authorization; // headers are lowercased
  console.log("header tokens", authHeader);

  if (authHeader && authHeader.startsWith("Bearer ")) {
    token = authHeader.split(" ")[1]; // split by space
  }

  if (!token) {
    return res.status(401).json({ message: "Not authorized, token missing" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("decoded", decoded);

    req.user = await User.findById(decoded.id).select("-password");
    console.log("user", req.user);

    if (!req.user) {
      return res.status(401).json({ message: "User not found, token invalid" });
    }

    next();
  } catch (err) {
    return res.status(401).json({ message: "Not authorized, token failed" });
  }
};

// Admin only access
export const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403).json({ message: "Admin resource. Access denied." });
  }
};
