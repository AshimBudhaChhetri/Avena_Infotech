// src/models/index.js
import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js"; // uses your configured instance



/** =====================
 *  Admin User
 * ===================== */
export const AdminUser = sequelize.define("admin_users", {
  id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING(120), allowNull: false },
  email: { type: DataTypes.STRING(160), allowNull: false, unique: true },
  password_hash: { type: DataTypes.STRING(200), allowNull: false },
});

/** =====================
 *  Blog
 * ===================== */
export const BlogPost = sequelize.define("blog_posts", {
  id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
  title: { type: DataTypes.STRING(220), allowNull: false },
  slug: { type: DataTypes.STRING(240), allowNull: false, unique: true },
  cover_image: { type: DataTypes.STRING(255) }, // /uploads/...
  tag_primary: { type: DataTypes.STRING(40) },
  tag_secondary: { type: DataTypes.STRING(40) },
  excerpt: { type: DataTypes.STRING(600) },
  content_html: { type: DataTypes.TEXT("long") },
  status: { type: DataTypes.ENUM("draft", "published"), defaultValue: "draft" },
  published_at: { type: DataTypes.DATE },
});

/** =====================
 *  Events & Media (combined)
 * ===================== */
export const EventMedia = sequelize.define("event_media", {
  id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
  // You can keep this 'type' enum even if the admin UI shows a single "Event & Media" menu.
  type: { type: DataTypes.ENUM("event", "media"), allowNull: false, defaultValue: "event" },
  title: { type: DataTypes.STRING(220), allowNull: false },
  slug: { type: DataTypes.STRING(240), allowNull: false, unique: true },
  cover_image: { type: DataTypes.STRING(255) },
  excerpt: { type: DataTypes.STRING(600) },
  content_html: { type: DataTypes.TEXT("long") },
  status: { type: DataTypes.ENUM("draft", "published"), defaultValue: "draft" },
  published_at: { type: DataTypes.DATE },
});

/** =====================
 *  Careers
 * ===================== */
export const Career = sequelize.define("careers", {
  id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
  title: { type: DataTypes.STRING(220), allowNull: false },
  slug: { type: DataTypes.STRING(240), allowNull: false, unique: true },
  employment_type: {
    type: DataTypes.ENUM("full-time", "part-time", "contract", "internship", "temporary", "other"),
    allowNull: false,
    defaultValue: "full-time",
  },
  level: {
    type: DataTypes.ENUM("junior", "mid", "senior", "lead", "manager"),
    allowNull: false,
    defaultValue: "junior",
  },
  category: { type: DataTypes.STRING(120), allowNull: false },
  location: { type: DataTypes.STRING(160) },
  excerpt: { type: DataTypes.STRING(600) },
  content_html: { type: DataTypes.TEXT("long") },
  status: { type: DataTypes.ENUM("open", "closed", "draft"), defaultValue: "open" },
  posted_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  deadline_at: { type: DataTypes.DATE, allowNull: true },
  cover_image: { type: DataTypes.STRING(255), allowNull: true },
});

/** =====================
 *  Contact messages
 * ===================== */
export const ContactMessage = sequelize.define("contact_messages", {
  id: { type: DataTypes.INTEGER.UNSIGNED, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(120), allowNull: false },
  email: { type: DataTypes.STRING(160), allowNull: false },
  phone: { type: DataTypes.STRING(40), allowNull: true },
  subject: { type: DataTypes.STRING(200), allowNull: true },
  message: { type: DataTypes.TEXT, allowNull: false },
  ip: { type: DataTypes.STRING(64), allowNull: true },
});

/** =========================================================
 *  PRIMARY SECTIONS (additions)
 *  - Web Solutions (flat)
 *  - Services (flat)
 *  - Products with Categories
 * ========================================================= */

/** Web Solutions (flat) */
export const WebSolution = sequelize.define("web_solutions", {
  id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
  title: { type: DataTypes.STRING(220), allowNull: false },
  slug: { type: DataTypes.STRING(240), allowNull: false, unique: true },
  excerpt: { type: DataTypes.STRING(600) },
  content_html: { type: DataTypes.TEXT("long") },
  cover_image: { type: DataTypes.STRING(255) },
  status: { type: DataTypes.ENUM("published", "draft"), defaultValue: "published" },
  published_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
});

// models/index.js
export const TeamMember = sequelize.define(
  "team_members",
  {
    id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING(160), allowNull: false },
    designation: { type: DataTypes.STRING(160), allowNull: false },
    image: { type: DataTypes.STRING(255), allowNull: true },
  },
  {
    timestamps: true,   // <-- let Sequelize set createdAt/updatedAt on insert/update
  }
);

/** Services (flat) */
export const Service = sequelize.define("services", {
  id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
  title: { type: DataTypes.STRING(220), allowNull: false },
  slug: { type: DataTypes.STRING(240), allowNull: false, unique: true },
  excerpt: { type: DataTypes.STRING(600) },
  content_html: { type: DataTypes.TEXT("long") },
  cover_image: { type: DataTypes.STRING(255) },
  status: { type: DataTypes.ENUM("published", "draft"), defaultValue: "published" },
  published_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
});

/** Products: categories + items */
export const ProductCategory = sequelize.define("product_categories", {
  id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING(160), allowNull: false },
  slug: { type: DataTypes.STRING(180), allowNull: false, unique: true },
  description: { type: DataTypes.STRING(600) },
});

export const Product = sequelize.define("products", {
  id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
  title: { type: DataTypes.STRING(220), allowNull: false },
  slug: { type: DataTypes.STRING(240), allowNull: false, unique: true },
  excerpt: { type: DataTypes.STRING(600) },
  content_html: { type: DataTypes.TEXT("long") },
  cover_image: { type: DataTypes.STRING(255) },
  status: { type: DataTypes.ENUM("published", "draft"), defaultValue: "published" },
  published_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  category_id: { type: DataTypes.INTEGER.UNSIGNED, allowNull: true },
});

/** Relations (Products) */
ProductCategory.hasMany(Product, { foreignKey: "category_id", onDelete: "SET NULL" });
Product.belongsTo(ProductCategory, { foreignKey: "category_id" });

/** Export the sequelize instance too (for sync/use) */
export { sequelize };
