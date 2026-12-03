import { Router } from "express";
import { submitContact } from "../controllers/contact.controller.js";

const r = Router();
r.post("/", submitContact); // POST /api/contact
export default r;
