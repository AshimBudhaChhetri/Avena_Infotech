import { Op } from "sequelize";
import { TeamMember } from "../models/index.js";

/**
 * Create Team Member
 * Body: name, designation
 * File: image (multipart/form-data)
 */
export const createTeamMember = async (req, res) => {
  try {
    const { name, designation } = req.body;
    if (!name || !designation) {
      return res.status(400).json({ error: "name and designation are required" });
    }

    const image = req.file ? `/uploads/${req.file.filename}` : null;

    const row = await TeamMember.create({ name, designation, image });
    res.json(row);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

/**
 * List Team Members (public)
 * Query: q (search in name/designation), page, limit
 */
export const listTeamMembers = async (req, res) => {
  const where = {};
  const { q } = req.query;

  if (q) {
    where[Op.or] = [
      { name: { [Op.like]: `%${q}%` } },
      { designation: { [Op.like]: `%${q}%` } },
    ];
  }

  const page = parseInt(req.query.page || "1", 10);
  const limit = parseInt(req.query.limit || "20", 10);
  const offset = (page - 1) * limit;

  const { rows, count } = await TeamMember.findAndCountAll({
    where,
    order: [["id", "DESC"]], // <-- no createdAt
    limit,
    offset,
    attributes: ["id", "name", "designation", "image"], // <-- no timestamps
  });

  res.json({
    items: rows,
    pagination: { page, limit, total: count, pages: Math.ceil(count / limit) },
  });
};


/**
 * Get one by id (public)
 * Param: id
 */
export const getTeamMember = async (req, res) => {
  const row = await TeamMember.findByPk(req.params.id);
  if (!row) return res.status(404).json({ error: "Not found" });
  res.json(row);
};

/**
 * Update Team Member (admin)
 * Body: name?, designation?
 * File: image? (multipart/form-data)
 * Param: id
 */
export const updateTeamMember = async (req, res) => {
  const row = await TeamMember.findByPk(req.params.id);
  if (!row) return res.status(404).json({ error: "Not found" });

  const { name, designation } = req.body;
  if (name !== undefined) row.name = name;
  if (designation !== undefined) row.designation = designation;
  if (req.file) row.image = `/uploads/${req.file.filename}`;

  await row.save();
  res.json(row);
};

/**
 * Delete Team Member (admin)
 * Param: id
 */
export const deleteTeamMember = async (req, res) => {
  const row = await TeamMember.findByPk(req.params.id);
  if (!row) return res.status(404).json({ error: "Not found" });
  await row.destroy();
  res.json({ ok: true });
};
