// src/features/clients/ClientLogosAdmin.jsx
import React, { useEffect, useState } from "react";
import "../testimonials/testimonial-admin.css";
import "../testimonials/testimonial-form-page.css";
import {
  apiGet,
  apiDel,
  apiPostForm,
  apiPutForm,
  API_BASE,
} from "../../admin/api";

export default function ClientLogosAdmin() {
  const [logos, setLogos] = useState([]);
  const [categories, setCategories] = useState([]);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  const loadCategories = async () => {
    try {
      const data = await apiGet(`/api/clients/categories`);
      setCategories(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error(e);
    }
  };

  const loadLogos = async () => {
    setLoading(true);
    try {
      const data = await apiGet(`/api/clients/logos?status=all`);
      let list = Array.isArray(data) ? data : [];

      // Search by client_name or category.name
      if (q.trim()) {
        const needle = q.trim().toLowerCase();
        list = list.filter((it) => {
          const client = (it.client_name || "").toLowerCase();
          const cat = (it.category?.name || "").toLowerCase();
          return client.includes(needle) || cat.includes(needle);
        });
      }

      // Status filter
      if (status === "published") {
        list = list.filter((it) => it.status === "published");
      } else if (status === "draft") {
        list = list.filter((it) => it.status === "draft");
      }

      setLogos(list);
    } catch (e) {
      alert(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
    loadLogos();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onSearch = (e) => {
    e.preventDefault();
    loadLogos();
  };

  const onDelete = async (id) => {
    if (!window.confirm("Delete this client logo?")) return;
    try {
      await apiDel(`/api/clients/logos/${id}`);
      loadLogos();
    } catch (e) {
      alert(e.message);
    }
  };

  const openCreate = () => {
    setEditing(null);
    setShowForm(true);
  };

  const openEdit = (logo) => {
    setEditing(logo);
    setShowForm(true);
  };

  const closeForm = () => {
    setEditing(null);
    setShowForm(false);
  };

  return (
    <>
      <div className="toolbar">
        <h2 className="toolbar__title">Client Logos</h2>
        <div className="toolbar__actions">
          <form onSubmit={onSearch} className="searchbar">
            <input
              className="searchbar__input"
              placeholder="Search by client or category…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <select
              className="searchbar__select"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="all">All</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
            <button className="btn" type="submit">
              <span className="i i-search" /> Search
            </button>
          </form>

          <button className="btn btn--cta" onClick={openCreate}>
            <span className="i i-plus" /> Add Logo
          </button>
        </div>
      </div>

      {showForm ? (
        <div className="panel">
          <div className="panel__head">
            <h3 className="panel__title">
              {editing ? "Edit Logo" : "Add Logo"}
            </h3>
          </div>
          <ClientLogoForm
            initial={editing}
            categories={categories}
            onSaved={() => {
              closeForm();
              loadLogos();
            }}
            onCancel={closeForm}
          />
        </div>
      ) : (
        <>
          {loading ? (
            <div className="empty">Loading…</div>
          ) : logos.length === 0 ? (
            <div className="empty">
              <div className="empty__icon">🏢</div>
              <div className="empty__title">No client logos</div>
              <div className="empty__desc">
                Add logos and assign them to your client categories.
              </div>
              <button className="btn btn--cta" onClick={openCreate}>
                <span className="i i-plus" /> Add logo
              </button>
            </div>
          ) : (
            <div className="t-grid">
              {logos.map((it) => (
                <article key={it.id} className="t-card">
                  <div className="t-card__thumb">
                    {it.image ? (
                      <img
                        src={`${API_BASE}${it.image}`}
                        alt={
                          it.client_name || it.category?.name || "Client logo"
                        }
                        loading="lazy"
                      />
                    ) : (
                      <div className="t-card__thumb--empty">No logo</div>
                    )}
                    <div
                      className={`t-card__badge ${
                        it.status === "published" ? "is-pub" : "is-draft"
                      }`}
                    >
                      {it.status}
                    </div>
                  </div>

                  <div className="t-card__body">
                    <h4 className="t-card__title">
                      {it.client_name || "Client Logo"}
                    </h4>
                    <p className="t-card__msg">
                      Category: {it.category?.name || "—"}
                    </p>
                    <div className="t-card__person">
                      <div className="t-card__sub">
                        Sort order: {it.sort_order ?? 0}
                      </div>
                    </div>

                    <div className="t-card__actions">
                      <button
                        className="btn btn--ghost"
                        onClick={() => openEdit(it)}
                      >
                        <span className="i i-edit" /> Edit
                      </button>
                      <button
                        className="btn btn--danger"
                        onClick={() => onDelete(it.id)}
                      >
                        <span className="i i-trash" /> Delete
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </>
  );
}

/* ---------- Inline logo form ---------- */

function ClientLogoForm({ initial, categories, onSaved, onCancel }) {
  const [categoryId, setCategoryId] = useState(
    initial?.category_id || initial?.category?.id || (categories[0]?.id ?? "")
  );
  const [clientName, setClientName] = useState(initial?.client_name || "");
  const [sortOrder, setSortOrder] = useState(initial?.sort_order ?? 0);
  const [status, setStatus] = useState(initial?.status || "published");
  const [image, setImage] = useState(null);
  const [saving, setSaving] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!categoryId) {
      alert("Please choose a category.");
      return;
    }

    try {
      setSaving(true);

      const body = {
        category_id: categoryId,
        client_name: clientName || undefined,
        sort_order: sortOrder !== "" ? Number(sortOrder) : 0,
        status,
      };

      if (image) body.image = image;

      if (initial?.id) {
        await apiPutForm(`/api/clients/logos/${initial.id}`, body);
      } else {
        await apiPostForm(`/api/clients/logos`, body);
      }

      onSaved?.();
    } catch (e) {
      alert(e.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit} className="t-form-page minimalist">
      <section className="tf-left">
        <div className="card">
          <div className="grid-2">
            <label className="f">
              <span className="f__label">Category *</span>
              <select
                className="f__input"
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                required
              >
                <option value="">Select category…</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="f">
              <span className="f__label">Client Name</span>
              <input
                className="f__input"
                placeholder="e.g., Busy Bee Café"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
              />
            </label>
          </div>

          <label className="f">
            <span className="f__label">Sort Order</span>
            <input
              className="f__input"
              type="number"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            />
          </label>
        </div>

        <div className="card">
          <div className="card__title">Logo</div>
          <input
            className="f__input"
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files?.[0] || null)}
          />
          {initial?.image && !image && (
            <div className="tf-preview">
              <img
                src={`${API_BASE}${initial.image}`}
                alt={initial?.client_name || "logo"}
              />
            </div>
          )}
        </div>
      </section>

      <aside className="tf-right">
        <div className="card slim">
          <div className="card__title">Publish</div>
          <label className="f">
            <span className="f__label">Status</span>
            <select
              className="f__input"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </label>

          <div className="row end gap">
            <button type="button" className="btn btn--sm" onClick={onCancel}>
              Cancel
            </button>
            <button disabled={saving} className="btn primary">
              {saving ? "Saving..." : initial ? "Save Changes" : "Add Logo"}
            </button>
          </div>
        </div>
      </aside>
    </form>
  );
}
