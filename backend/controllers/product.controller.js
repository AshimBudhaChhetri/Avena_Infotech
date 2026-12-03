import slugify from "slugify";
import { ProductCategory, Product } from "../models/index.js";

// PUBLIC
export const listProductCategories = async (_req, res) => {
  const cats = await ProductCategory.findAll({
    order: [["name", "ASC"]],
    attributes: ["id", "name", "slug", "description"]
  });
  res.json(cats);
};

export const listProductsByCategory = async (req, res) => {
  const cat = await ProductCategory.findOne({ where: { slug: req.params.slug } });
  if (!cat) return res.status(404).json({ error: "Category not found" });

  const where = { category_id: cat.id };
  if (req.query.status) where.status = req.query.status;

  const items = await Product.findAll({
    where,
    order: [["published_at", "DESC"]],
    attributes: ["id", "title", "slug", "excerpt", "cover_image", "status", "published_at", "category_id"]
  });

  res.json({ category: cat, items });
};

export const getProduct = async (req, res) => {
  const row = await Product.findOne({
    where: { slug: req.params.slug },
    include: [{ model: ProductCategory, attributes: ["id", "name", "slug"] }]
  });
  if (!row) return res.status(404).json({ error: "Not found" });
  res.json(row);
};

// ADMIN: categories
export const createCategory = async (req, res) => {
  const { name, description } = req.body;
  if (!name) return res.status(400).json({ error: "name is required" });
  const slug = slugify(name, { lower: true, strict: true });
  const row = await ProductCategory.create({ name, description, slug });
  res.json(row);
};

export const updateCategory = async (req, res) => {
  const row = await ProductCategory.findByPk(req.params.id);
  if (!row) return res.status(404).json({ error: "Not found" });
  const { name, description } = req.body;
  if (name) { row.name = name; row.slug = slugify(name, { lower: true, strict: true }); }
  if (description !== undefined) row.description = description;
  await row.save();
  res.json(row);
};

export const deleteCategory = async (req, res) => {
  const row = await ProductCategory.findByPk(req.params.id);
  if (!row) return res.status(404).json({ error: "Not found" });
  await row.destroy();
  res.json({ ok: true });
};
