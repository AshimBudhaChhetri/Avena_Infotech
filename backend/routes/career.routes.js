import { Router } from "express";
import { verifyToken } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";
import {
  createCareer, listCareers, getCareer, updateCareer, deleteCareer
} from "../controllers/career.controller.js";

const r = Router();

// Public
r.get("/", listCareers);
r.get("/:slug", getCareer);

// Admin
r.post("/", verifyToken, upload.single("cover_image"), createCareer);
r.put("/:id", verifyToken, upload.single("cover_image"), updateCareer);
r.delete("/:id", verifyToken, deleteCareer);

export default r;
