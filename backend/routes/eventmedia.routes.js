import { Router } from "express";
import { verifyToken } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";
import {
  createEventMedia,
  listEventMedia,
  getEventMedia,
  updateEventMedia,
  deleteEventMedia,
} from "../controllers/eventmedia.controller.js";

const r = Router();

r.get("/", listEventMedia);
r.get("/:slug", getEventMedia);
r.post("/", verifyToken, upload.single("cover_image"), createEventMedia);
r.put("/:id", verifyToken, upload.single("cover_image"), updateEventMedia);
r.delete("/:id", verifyToken, deleteEventMedia);

export default r;
