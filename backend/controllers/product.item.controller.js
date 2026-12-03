import slugify from "slugify";
import { Product } from "../models/index.js";

// list handled by /category/:slug/items in product.controller.js

export const createProduct = async (req, res) => {
  const { title, excerpt, content_html, status, published_at, category_id } = req.body;
  if (!title) return res.status(400).json({ error: "title is required" });
  if (!category_id) return res.status(400).json({ error: "category_id is required" });
  const slug = slugify(title, { lower: true, strict: true });
  const cover_image = req.file ? `/uploads/${req.file.filename}` : null;

  const row = await Product.create({
    title, slug, excerpt, content_html, cover_image, status, published_at, category_id
  });
  res.json(row);
};

export const updateProduct = async (req, res) => {
  const row = await Product.findByPk(req.params.id);
  if (!row) return res.status(404).json({ error: "Not found" });

  const { title, excerpt, content_html, status, published_at, category_id } = req.body;
  if (title) { row.title = title; row.slug = slugify(title, { lower: true, strict: true }); }
  if (excerpt !== undefined) row.excerpt = excerpt;
  if (content_html !== undefined) row.content_html = content_html;
  if (status !== undefined) row.status = status;
  if (published_at !== undefined) row.published_at = published_at;
  if (category_id !== undefined) row.category_id = category_id;
  if (req.file) row.cover_image = `/uploads/${req.file.filename}`;

  await row.save();
  res.json(row);
};

export const deleteProduct = async (req, res) => {
  const row = await Product.findByPk(req.params.id);
  if (!row) return res.status(404).json({ error: "Not found" });
  await row.destroy();
  res.json({ ok: true });
};
