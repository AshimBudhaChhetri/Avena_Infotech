import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import path from "path";
import eventMediaRoutes from "./routes/eventmedia.routes.js";
import { fileURLToPath } from "url";
import careerRoutes from "./routes/career.routes.js";
import contactRoutes from "./routes/contact.routes.js";
// Routes
import authRoutes from "./routes/auth.routes.js";
import blogRoutes from "./routes/blog.routes.js";
import webRoutes from "./routes/websolutions.routes.js";
import serviceRoutes from "./routes/services.routes.js";
import productRoutes from "./routes/products.routes.js";
import teamRoutes from "./routes/team.routes.js";



const app = express();

const ALLOWED_ORIGINS = ["http://localhost:3000", "http://127.0.0.1:3000", "http://localhost:3001", "http://127.0.0.1:3001"];
// File utilities
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(express.json({ limit: "2mb" }));
app.use(cookieParser());
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
    crossOriginEmbedderPolicy: false,
  })
);
// ✅ Fix: Allow all origins for now (for testing / development)
app.use(
  cors({
    origin(origin, cb) {
      // allow same-origin/no-origin tools (curl/Postman) and your whitelisted origins
      if (!origin || ALLOWED_ORIGINS.includes(origin)) return cb(null, true);
      return cb(new Error("CORS not allowed for this origin"), false);
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
// Static uploads
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// Routes
app.get("/api/health", (req, res) => res.json({ ok: true, app: "Avena API" }));
app.use("/api/auth", authRoutes);
app.use("/api/blog", blogRoutes);
app.use("/api/eventmedia", eventMediaRoutes);
app.use("/api/careers", careerRoutes);
app.use("/api/contact", contactRoutes);
// PRIMARY sections
app.use("/api/websolutions", webRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/products", productRoutes);
app.use("/api/team", teamRoutes);


// server.js
app.use((err, req, res, next) => {
  console.error(err);
  if (req.path.startsWith("/api/")) {
    const status = err.status || err.statusCode || 500;
    const message = err?.original?.sqlMessage || err?.message || "Server error";
    return res.status(status).json({ error: message });
  }
  next(err);
});



// ✅ Optional: Default route
app.get("/", (req, res) => res.send("Avena Backend Running..."));

// Export
export default app;
