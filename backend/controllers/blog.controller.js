import slugify from "slugify";
import { BlogPost } from "../models/index.js";

/** Create (admin) */
export const createPost = async (req, res) => {
  try {
    const { title, tag_primary, tag_secondary, excerpt, content_html, status, published_at } = req.body;
    if (!title) return res.status(400).json({ error: "title is required" });

    const slug = slugify(title, { lower: true, strict: true });
    const cover_image = req.file ? `/uploads/${req.file.filename}` : null;

    const row = await BlogPost.create({
      title, slug, tag_primary, tag_secondary, excerpt,
      content_html, status, published_at, cover_image
    });

    res.json(row);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

/** Public list (cards) */
export const listCards = async (req, res) => {
  const where = {};
  if (req.query.status) where.status = req.query.status;     // e.g. ?status=published

  // optional pagination
  const page = parseInt(req.query.page || "1", 10);
  const limit = parseInt(req.query.limit || "12", 10);
  const offset = (page - 1) * limit;

  const { rows, count } = await BlogPost.findAndCountAll({
    where,
    order: [["id", "DESC"]],
    limit,
    offset,
    attributes: [
      "id", "title", "slug", "cover_image",
      "tag_primary", "tag_secondary", "excerpt", "published_at", "status"
    ]
  });

  res.json({
    items: rows,
    pagination: { page, limit, total: count, pages: Math.ceil(count / limit) }
  });
};

/** Public details (full content) */
export const getPost = async (req, res) => {
  const row = await BlogPost.findOne({ where: { slug: req.params.slug } });
  if (!row) return res.status(404).json({ error: "Not found" });
  res.json(row);
};

/** Update (admin) */
export const updatePost = async (req, res) => {
  try {
    const row = await BlogPost.findByPk(req.params.id);
    if (!row) return res.status(404).json({ error: "Post not found" });

    const { title, tag_primary, tag_secondary, excerpt, content_html, status, published_at } = req.body;

    if (title) {
      row.title = title;
      row.slug = slugify(title, { lower: true, strict: true });
    }

    row.tag_primary = tag_primary ?? row.tag_primary;
    row.tag_secondary = tag_secondary ?? row.tag_secondary;
    row.excerpt = excerpt ?? row.excerpt;
    row.content_html = content_html ?? row.content_html;
    row.status = status ?? row.status;
    row.published_at = published_at ?? row.published_at;

    if (req.file) row.cover_image = `/uploads/${req.file.filename}`;
    await row.save();

    res.json({ ok: true, post: row });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

/** Delete (admin) */
export const deletePost = async (req, res) => {
  const row = await BlogPost.findByPk(req.params.id);
  if (!row) return res.status(404).json({ error: "Not found" });
  await row.destroy();
  res.json({ ok: true });
};
