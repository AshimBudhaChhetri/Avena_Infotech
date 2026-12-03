// src/middleware/auth.js
import jwt from "jsonwebtoken";

export function verifyToken(req, res, next) {
  try {
    // Prefer cookie, but also accept Authorization: Bearer ...
    let token = req.cookies?.token;
    if (!token) {
      const auth = req.get("authorization") || req.get("Authorization");
      if (auth && auth.startsWith("Bearer ")) token = auth.slice(7);
    }

    if (!token) return res.status(401).json({ error: "Not authorized" });

    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload; // e.g., { id, email, iat, exp }
    return next();
  } catch (err) {
    if (err?.name === "TokenExpiredError") {
      return res.status(401).json({ error: "Session expired" });
    }
    return res.status(401).json({ error: "Invalid token" });
  }
}
