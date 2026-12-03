import { Router } from "express";
import { verifyToken } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";
import {
  createTeamMember,
  listTeamMembers,
  getTeamMember,
  updateTeamMember,
  deleteTeamMember,
} from "../controllers/team.controller.js";

const r = Router();

// Public
r.get("/", listTeamMembers);
r.get("/:id", getTeamMember);

// Admin (protected)
r.post("/", verifyToken, upload.single("image"), createTeamMember);
r.put("/:id", verifyToken, upload.single("image"), updateTeamMember);
r.delete("/:id", verifyToken, deleteTeamMember);

export default r;
