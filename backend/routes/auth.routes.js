import { Router } from "express";
import { registerAdmin, login, logout } from "../controllers/auth.controller.js";
import { verifyToken } from "../middleware/auth.js";

const r = Router();

r.post("/register", registerAdmin);   // one-time to create first admin
r.post("/login", login);
r.post("/logout", logout);
r.get("/check", verifyToken, (req, res) => res.json({ ok: true, user: req.user }));

export default r;
