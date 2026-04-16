// middleware/authMiddleware.js
import jwt from "jsonwebtoken";
import Dairy from "../models/dairy.js";
export const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization?.startsWith("Bearer")) {
    try {
      token = req.headers.authorization.split(" ")[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      req.dairy = await Dairy.findById(decoded.id).select("-password");

      return next(); // ✅ add return
    } catch (error) {
      return res.status(401).json({ message: "Not authorized" });
    }
  }

  return res.status(401).json({ message: "No token provided" });
};