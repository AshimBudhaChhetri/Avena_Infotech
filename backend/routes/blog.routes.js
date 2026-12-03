import { Router } from "express";
import { verifyToken } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";
import {
  createPost, listCards, getPost, updatePost, deletePost
} from "../controllers/blog.controller.js";

const r = Router();

// public
r.get("/", listCards);           // ?status=published&page=1&limit=12
r.get("/:slug", getPost);        // full article

// admin
r.post("/", verifyToken, upload.single("cover_image"), createPost);
r.put("/:id", verifyToken, upload.single("cover_image"), updatePost);
r.delete("/:id", verifyToken, deletePost);

export default r;
