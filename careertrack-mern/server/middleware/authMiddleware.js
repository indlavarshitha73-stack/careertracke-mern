import jwt from "jsonwebtoken";
import { databaseMode } from "../config/db.js";
import User from "../models/User.js";
import { memoryAuthStore } from "../config/memoryAuthStore.js";

export async function protect(req, res, next) {
  try {
    const header = req.headers.authorization || "";
    if (!header.startsWith("Bearer ")) {
      return res.status(401).json({ success: false, message: "Authentication required" });
    }
    const secret = process.env.JWT_SECRET || "careertrack-development-secret";
    const decoded = jwt.verify(header.slice(7), secret);
    if (databaseMode === "memory") {
      const user = memoryAuthStore.get(decoded.id);
      if (!user) return res.status(401).json({ success: false, message: "User not found" });
      req.user = user;
      return next();
    }
    const user = await User.findById(decoded.id);
    if (!user) return res.status(401).json({ success: false, message: "User not found" });
    req.user = user;
    next();
  } catch {
    res.status(401).json({ success: false, message: "Invalid or expired session" });
  }
}
