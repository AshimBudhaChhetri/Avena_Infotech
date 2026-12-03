// src/controllers/auth.controller.js
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
// Prefer to call dotenv.config() once in src/server.js
import { AdminUser } from "../models/index.js";

const COOKIE_BASE = {
  httpOnly: true,
  sameSite: "lax",        // keep 'lax' for localhost; use 'none' with secure:true if cross-site
  path: "/",
  maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
};

const cookieOptions = (req) => ({
  ...COOKIE_BASE,
  // On localhost (http) -> secure:false. In prod (https) -> secure:true.
  secure: process.env.NODE_ENV === "production", // or: !!req.secure
});

export const registerAdmin = async (req, res) => {
  try {
    const { name, email, password } = req.body || {};
    if (!name || !email || !password) {
      return res.status(400).json({ error: "name, email and password are required" });
    }

    const hash = await bcrypt.hash(password, 10);
    const user = await AdminUser.create({ name, email, password_hash: hash });

    res.json({ message: "Admin created", id: user.id });
  } catch (e) {
    // Optional: friendlier message on unique email
    if (e?.name === "SequelizeUniqueConstraintError") {
      return res.status(409).json({ error: "Email already exists" });
    }
    res.status(400).json({ error: e.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ error: "email and password required" });
    }

    const user = await AdminUser.findOne({ where: { email } });
    if (!user || !user.password_hash) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) return res.status(401).json({ error: "Invalid credentials" });

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ error: "JWT_SECRET not configured" });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: "admin" },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.cookie("token", token, cookieOptions(req));

    // Return minimal user info so the UI can show “Hi, Avena Admin”
    res.json({
      message: "Login successful",
      user: { id: user.id, email: user.email, name: user.name }
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

export const logout = (req, res) => {
  // Must match cookie options (at least the path) to clear
  res.clearCookie("token", { path: "/" });
  res.json({ message: "Logged out" });
};

// Handy for the frontend to confirm session on page load
export const check = (req, res) => {
  // This assumes verifyToken ran before this handler and put payload on req.user
  // If you prefer, you can decode here instead.
  res.json({ ok: true, user: req.user || null });
};
