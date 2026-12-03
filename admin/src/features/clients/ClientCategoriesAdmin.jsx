// src/features/clients/ClientCategoriesAdmin.jsx
import React, { useEffect, useState } from "react";
import "../testimonials/testimonial-admin.css";
import "../testimonials/testimonial-form-page.css";
import { apiGet, apiDel, apiPost, apiPut } from "../../admin/api";

export default function ClientCategoriesAdmin() {
  const [items, setItems] = useState([]);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams();
      if (q.trim()) qs.set("q", q.trim());
      const data = await apiGet(`/api/clients/categories?${qs.toString()}`);
      setItems(Array.isArray(data) ? data : []);
    } catch (e) {
      alert(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onSearch = (e) => {
    e.preventDefault();
    load();
  };

  const onDelete = async (id) => {
    if (!window.confirm("Delete this category? All its logos will also be deleted.")) return;
    try {
      await apiDel(`/api/clients/categories/${id}`);
      load();
    } catch (e) {
      alert(e.message);
    }
  };

  const openCreate = () => {
    setEditing(null);
    setShowForm(true);
  };

  const openEdit = (cat) => {
    setEditing(cat);
    setShowForm(true);
  };

  const closeForm = () => {
    setEditing(null);
    setShowForm(false);
  };

  return (
    <>
      <div className="toolbar">
        <h2 className="toolbar__title">Client Categories</h2>
        <div className="toolbar__actions">
          <form onSubmit={onSearch} className="searchbar">
            <input
              className="searchbar__input"
              placeholder="Search categories…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <button className="btn" type="submit">
              <span className="i i-search" /> Search
            </button>
          </form>

          <button className="btn btn--cta" onClick={openCreate}>
            <span className="i i-plus" /> Add Category
          </button>
        </div>
      </div>

      {showForm ? (
        <div className="panel">
          <div className="panel__head">
            <h3 className="panel__title">
              {editing ? "Edit Category" : "Add Category"}
            </h3>
          </div>
          <CategoryForm
            initial={editing}
            onSaved={() => {
              closeForm();
              load();
            }}
            onCancel={closeForm}
          />
        </div>
      ) : (
        <>
          {loading ? (
            <div className="empty">Loading…</div>
          ) : items.length === 0 ? (
            <div className="empty">
              <div className="empty__icon">📂</div>
              <div className="empty__title">No client categories</div>
              <div className="empty__desc">
                Click the button to add your first category.
              </div>
              <button className="btn btn--cta" onClick={openCreate}>
                <span className="i i-plus" /> Add category
              </button>
            </div>
          ) : (
            <div className="t-grid">
              {items.map((cat) => (
                <article key={cat.id} className="t-card">
                  <div className="t-card__body">
                    <h4 className="t-card__title">{cat.name}</h4>
                    {cat.description && (
                      <p className="t-card__msg">{cat.description}</p>
                    )}
                    <div className="t-card__person">
                      <div className="t-card__sub">
                        Sort order: {cat.sort_order ?? 0}
                      </div>
                    </div>
                    <div className="t-card__actions">
                      <button
                        className="btn btn--ghost"
                        onClick={() => openEdit(cat)}
                      >
                        <span className="i i-edit" /> Edit
                      </button>
                      <button
                        className="btn btn--danger"
                        onClick={() => onDelete(cat.id)}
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

/* ---------- Inline form for category ---------- */

function CategoryForm({ initial, onSaved, onCancel }) {
  const [name, setName] = useState(initial?.name || "");
  const [description, setDescription] = useState(initial?.description || "");
  const [sortOrder, setSortOrder] = useState(initial?.sort_order ?? 0);
  const [saving, setSaving] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      alert("Name is required.");
      return;
    }

    try {
      setSaving(true);
      const body = {
        name,
        description: description || undefined,
        sort_order: sortOrder !== "" ? Number(sortOrder) : 0,
      };

      if (initial?.id) {
        await apiPut(`/api/clients/categories/${initial.id}`, body);
      } else {
        await apiPost(`/api/clients/categories`, body);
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
          <label className="f">
            <span className="f__label">Category Name *</span>
            <input
              className="f__input"
              placeholder="e.g., IT & Networking"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>

          <label className="f">
            <span className="f__label">Description</span>
            <textarea
              className="f__input"
              rows={3}
              placeholder="Short description shown under the category."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </label>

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
      </section>

      <aside className="tf-right">
        <div className="card slim">
          <div className="card__title">Actions</div>
          <div className="row end gap">
            <button type="button" className="btn btn--sm" onClick={onCancel}>
              Cancel
            </button>
            <button disabled={saving} className="btn primary">
              {saving
                ? "Saving..."
                : initial
                ? "Save Changes"
                : "Add Category"}
            </button>
          </div>
        </div>
      </aside>
    </form>
  );
}
