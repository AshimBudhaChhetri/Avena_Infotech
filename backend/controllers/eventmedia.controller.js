import slugify from "slugify";
import { EventMedia } from "../models/index.js";

// Create
export const createEventMedia = async (req, res) => {
  try {
    const { title, excerpt, content_html, type, status, published_at } = req.body;
    if (!title || !type) return res.status(400).json({ error: "Title and type are required" });

    const slug = slugify(title, { lower: true, strict: true });
    const cover_image = req.file ? `/uploads/${req.file.filename}` : null;

    const row = await EventMedia.create({ title, slug, excerpt, content_html, type, status, published_at, cover_image });
    res.json(row);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

// List (with optional type filter)
export const listEventMedia = async (req, res) => {
  const where = {};
  if (req.query.status) where.status = req.query.status;
  if (req.query.type) where.type = req.query.type;

  const page = parseInt(req.query.page || "1", 10);
  const limit = parseInt(req.query.limit || "12", 10);
  const offset = (page - 1) * limit;

  const { rows, count } = await EventMedia.findAndCountAll({
    where,
    order: [["id", "DESC"]],
    limit,
    offset,
    attributes: ["id", "title", "slug", "type", "cover_image", "excerpt", "published_at", "status"]
  });

  res.json({
    items: rows,
    pagination: { page, limit, total: count, pages: Math.ceil(count / limit) },
  });
};

// Get single
export const getEventMedia = async (req, res) => {
  const row = await EventMedia.findOne({ where: { slug: req.params.slug } });
  if (!row) return res.status(404).json({ error: "Not found" });
  res.json(row);
};

// Update
export const updateEventMedia = async (req, res) => {
  const row = await EventMedia.findByPk(req.params.id);
  if (!row) return res.status(404).json({ error: "Not found" });

  const { title, excerpt, content_html, type, status, published_at } = req.body;
  if (title) { row.title = title; row.slug = slugify(title, { lower: true, strict: true }); }
  if (excerpt !== undefined) row.excerpt = excerpt;
  if (content_html !== undefined) row.content_html = content_html;
  if (type !== undefined) row.type = type;
  if (status !== undefined) row.status = status;
  if (published_at !== undefined) row.published_at = published_at;
  if (req.file) row.cover_image = `/uploads/${req.file.filename}`;

  await row.save();
  res.json(row);
};

// Delete
export const deleteEventMedia = async (req, res) => {
  const row = await EventMedia.findByPk(req.params.id);
  if (!row) return res.status(404).json({ error: "Not found" });
  await row.destroy();
  res.json({ ok: true });
};
