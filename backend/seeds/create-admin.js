import dotenv from "dotenv";
dotenv.config();

import bcrypt from "bcryptjs";
import { sequelize } from "../config/db.js";
import { AdminUser } from "../models/index.js";

async function run() {
  try {
    await sequelize.authenticate();
    await sequelize.sync(); // ensures table exists

    const email = "admin@avena.com";
    const name = "Avena Admin";
    const password_hash = bcrypt.hashSync("admin123", 10);

    const [user, created] = await AdminUser.findOrCreate({
      where: { email },
      defaults: { name, password_hash }
    });

    if (!created) {
      user.name = name;
      user.password_hash = password_hash; // reset password if already existed
      await user.save();
    }

    console.log("✅ Admin ready: admin@avena.com / admin123");
    process.exit(0);
  } catch (e) {
    console.error("❌ Failed to create admin:", e);
    process.exit(1);
  }
}
run();
