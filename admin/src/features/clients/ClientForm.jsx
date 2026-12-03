// src/features/clients/ClientForm.jsx
import React, { useState } from "react";
import "../testimonials/testimonial-form-page.css";
import { apiPostForm, apiPutForm, API_BASE } from "../../admin/api";

export default function ClientForm({ initial, onSaved, onCancel }) {
  const [categoryName, setCategoryName] = useState(initial?.category_name || "");
  const [categoryDescription, setCategoryDescription] = useState(
    initial?.category_description || ""
  );
  const [clientName, setClientName] = useState(initial?.client_name || "");
  const [sortOrder, setSortOrder] = useState(
    initial?.sort_order ?? 0
  );
  const [status, setStatus] = useState(initial?.status || "published");
  const [image, setImage] = useState(null);
  const [saving, setSaving] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!categoryName.trim()) {
      alert("Category name is required.");
      return;
    }

    try {
      setSaving(true);

      const body = {
        category_name: categoryName,
        category_description: categoryDescription || undefined,
        client_name: clientName || undefined,
        sort_order: sortOrder !== "" ? Number(sortOrder) : 0,
        status,
      };

      if (image) {
        body.image = image; // apiPostForm/apiPutForm handles FormData
      }

      if (initial?.id) {
        await apiPutForm(`/api/clients/${initial.id}`, body);
      } else {
        await apiPostForm(`/api/clients`, body);
      }

      onSaved?.();
    } catch (err) {
      alert(err.message);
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
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)}
              required
            />
          </label>

          <label className="f">
            <span className="f__label">Category Description</span>
            <textarea
              className="f__input"
              rows={3}
              placeholder="Short description of this client segment."
              value={categoryDescription}
              onChange={(e) => setCategoryDescription(e.target.value)}
            />
          </label>

          <div className="grid-2">
            <label className="f">
              <span className="f__label">Client Name</span>
              <input
                className="f__input"
                placeholder="e.g., Busy Bee Café"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
              />
            </label>

            <label className="f">
              <span className="f__label">Sort Order</span>
              <input
                className="f__input"
                type="number"
                placeholder="0"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
              />
            </label>
          </div>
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
                alt={initial?.client_name || initial?.category_name || "logo"}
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
            <button
              type="button"
              className="btn btn--sm"
              onClick={onCancel}
            >
              Cancel
            </button>
            <button disabled={saving} className="btn primary">
              {saving
                ? "Saving..."
                : initial
                ? "Save Changes"
                : "Add Client"}
            </button>
          </div>
        </div>
      </aside>
    </form>
  );
}
