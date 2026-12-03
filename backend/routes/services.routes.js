import { Router } from "express";
import { verifyToken } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";
import { Service } from "../models/index.js";
import { makeSimpleCrud } from "../controllers/simpleCrud.js";

const r = Router();
const ctrl = makeSimpleCrud(Service);

r.get("/", ctrl.list);
r.get("/:slug", ctrl.get);
r.post("/", verifyToken, upload.single("cover_image"), ctrl.create);
r.put("/:id", verifyToken, upload.single("cover_image"), ctrl.update);
r.delete("/:id", verifyToken, ctrl.remove);

export default r;
