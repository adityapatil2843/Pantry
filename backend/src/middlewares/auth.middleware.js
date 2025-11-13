// src/middlewares/auth.middleware.js
import { verifyToken } from "../utils/token.js";
import User from "../models/user.model.js";

/**
 * Middleware: requireAuth
 * - Checks for JWT in cookies or Authorization header
 * - Verifies token using our util function
 * - Attaches authenticated user (without password) to req.user
 * - Returns 401 on invalid/missing token
 */
export const requireAuth = async (req, res, next) => {
  try {
    // Try cookie first, then Bearer token
    const token =
      req.cookies?.token ||
      (req.headers.authorization && req.headers.authorization.split(" ")[1]);

    if (!token) {
      return res.status(401).json({ error: "Authentication required" });
    }

    // Verify and decode token
    const decoded = verifyToken(token);
    if (!decoded?.id) {
      return res.status(401).json({ error: "Invalid token" });
    }

    // Find user
    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      return res.status(401).json({ error: "User not found" });
    }

    // Attach to request
    req.user = user;

    // Move to next middleware or controller
    next();
  } catch (err) {
    console.error("Auth middleware error:", err.message || err);
    return res.status(401).json({ error: "Invalid or expired token" });
  }
};
