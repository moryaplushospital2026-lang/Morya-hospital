import jwt from "jsonwebtoken";
import { getJwtSecret } from "../config/security.js";

export function requireAdmin(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ message: "Authentication required" });
  }

  try {
    req.admin = jwt.verify(token, getJwtSecret(), {
      algorithms: ["HS256"],
      issuer: "morya-plus-admin",
      audience: "morya-plus-cms",
    });
    return next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}
