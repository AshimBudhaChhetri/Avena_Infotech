import dotenv from "dotenv";
dotenv.config();
import app from "./app.js";
import { connectDB } from "./config/db.js";
import { sequelize } from "./models/index.js";

const PORT = process.env.PORT || 5000;

(async () => {
  await connectDB();
  await sequelize.sync(); // auto-create tables
  app.listen(PORT, () => console.log(`🚀 Avena backend running at http://localhost:${PORT}`));
})();
