import slugify from "slugify";

export const makeSimpleCrud = (Model) => {
  // GET /?status=&page=&limit=
  const list = async (req, res) => {
    const page = Math.max(1, parseInt(req.query.page || "1", 10));
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit || "12", 10)));
    const where = {};
    if (req.query.status) where.status = req.query.status;

    const { rows, count } = await Model.findAndCountAll({
      where,
      order: [["published_at", "DESC"]],
      offset: (page - 1) * limit,
      limit,
    });
    res.json({ items: rows, total: count, page, limit });
  };

  // GET /:slug
  const get = async (req, res) => {
    const row = await Model.findOne({ where: { slug: req.params.slug } });
    if (!row) return res.status(404).json({ error: "Not found" });
    res.json(row);
  };

  // POST (admin)
  const create = async (req, res) => {
    const { title, excerpt, content_html, status, published_at } = req.body;
    if (!title) return res.status(400).json({ error: "title is required" });
    const slug = slugify(title, { lower: true, strict: true });
    const cover_image = req.file ? `/uploads/${req.file.filename}` : null;

    const row = await Model.create({
      title, slug, excerpt, content_html, status, published_at, cover_image
    });
    res.json(row);
  };

  // PUT /:id (admin)
  const update = async (req, res) => {
    const row = await Model.findByPk(req.params.id);
    if (!row) return res.status(404).json({ error: "Not found" });

    const { title, excerpt, content_html, status, published_at } = req.body;
    if (title) { row.title = title; row.slug = slugify(title, { lower: true, strict: true }); }
    if (excerpt !== undefined) row.excerpt = excerpt;
    if (content_html !== undefined) row.content_html = content_html;
    if (status !== undefined) row.status = status;
    if (published_at !== undefined) row.published_at = published_at;
    if (req.file) row.cover_image = `/uploads/${req.file.filename}`;

    await row.save();
    res.json(row);
  };

  // DELETE /:id (admin)
  const remove = async (req, res) => {
    const row = await Model.findByPk(req.params.id);
    if (!row) return res.status(404).json({ error: "Not found" });
    await row.destroy();
    res.json({ ok: true });
  };

  return { list, get, create, update, remove };
};
