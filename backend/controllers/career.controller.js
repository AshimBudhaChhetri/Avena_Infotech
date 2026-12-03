import slugify from "slugify";
import { Op } from "sequelize";
import { Career } from "../models/index.js";

export const createCareer = async (req, res) => {
  try {
    const {
      title, employment_type, level, category,
      location, excerpt, content_html, status,
      posted_at, deadline_at
    } = req.body;

    if (!title || !employment_type || !level || !category) {
      return res.status(400).json({ error: "title, employment_type, level, category are required" });
    }

    const slug = slugify(title, { lower: true, strict: true });
    const cover_image = req.file ? `/uploads/${req.file.filename}` : null;

    const row = await Career.create({
      title, slug, employment_type, level, category, location,
      excerpt, content_html, status, posted_at, deadline_at, cover_image
    });

    res.json(row);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

export const listCareers = async (req, res) => {
  const where = {};
  const { q, status, type, level, category } = req.query;

  if (status) where.status = status;
  if (type) where.employment_type = type;
  if (level) where.level = level;
  if (category) where.category = category;
  if (q) {
    where[Op.or] = [
      { title: { [Op.like]: `%${q}%` } },
      { category: { [Op.like]: `%${q}%` } },
      { excerpt: { [Op.like]: `%${q}%` } }
    ];
  }

  const page = parseInt(req.query.page || "1", 10);
  const limit = parseInt(req.query.limit || "12", 10);
  const offset = (page - 1) * limit;

  const { rows, count } = await Career.findAndCountAll({
    where,
    order: [["posted_at", "DESC"]],
    limit,
    offset,
    attributes: [
      "id","title","slug","employment_type","level","category",
      "excerpt","posted_at","deadline_at","status","cover_image","location"
    ]
  });

  res.json({
    items: rows,
    pagination: { page, limit, total: count, pages: Math.ceil(count / limit) }
  });
};

export const getCareer = async (req, res) => {
  const row = await Career.findOne({ where: { slug: req.params.slug } });
  if (!row) return res.status(404).json({ error: "Not found" });
  res.json(row);
};

export const updateCareer = async (req, res) => {
  const row = await Career.findByPk(req.params.id);
  if (!row) return res.status(404).json({ error: "Not found" });

  const {
    title, employment_type, level, category,
    location, excerpt, content_html, status, posted_at, deadline_at
  } = req.body;

  if (title) { row.title = title; row.slug = slugify(title, { lower: true, strict: true }); }
  if (employment_type) row.employment_type = employment_type;
  if (level) row.level = level;
  if (category) row.category = category;
  if (location !== undefined) row.location = location;
  if (excerpt !== undefined) row.excerpt = excerpt;
  if (content_html !== undefined) row.content_html = content_html;
  if (status !== undefined) row.status = status;
  if (posted_at !== undefined) row.posted_at = posted_at;
  if (deadline_at !== undefined) row.deadline_at = deadline_at;

  if (req.file) row.cover_image = `/uploads/${req.file.filename}`;

  await row.save();
  res.json(row);
};

export const deleteCareer = async (req, res) => {
  const row = await Career.findByPk(req.params.id);
  if (!row) return res.status(404).json({ error: "Not found" });
  await row.destroy();
  res.json({ ok: true });
};
