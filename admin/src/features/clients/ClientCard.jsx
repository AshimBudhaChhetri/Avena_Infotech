// src/features/clients/ClientCard.jsx
import React from "react";
import { API_BASE } from "../../admin/api";

export default function ClientCard({ item, onEdit, onDelete }) {
  const imgSrc = item.image ? `${API_BASE}${item.image}` : null;

  return (
    <article className="t-card">
      <div className="t-card__thumb">
        {imgSrc ? (
          <img src={imgSrc} alt={item.client_name || item.category_name} loading="lazy" />
        ) : (
          <div className="t-card__thumb--empty">No Logo</div>
        )}
        <div
          className={`t-card__badge ${
            item.status === "published" ? "is-pub" : "is-draft"
          }`}
        >
          {item.status}
        </div>
      </div>

      <div className="t-card__body">
        {/* Category info */}
        <div>
          <h4 className="t-card__title">
            {item.category_name || "No category"}
          </h4>
          {item.category_description && (
            <p className="t-card__msg">
              {item.category_description.length > 140
                ? item.category_description.slice(0, 140) + "…"
                : item.category_description}
            </p>
          )}
        </div>

        {/* Client name */}
        {item.client_name && (
          <div className="t-card__person">
            <div className="t-card__name">{item.client_name}</div>
            <div className="t-card__sub">
              Sort order: {item.sort_order ?? 0}
            </div>
          </div>
        )}

        <div className="t-card__actions">
          <button
            className="btn btn--ghost"
            onClick={() => onEdit(item)}
            title="Edit"
          >
            <span className="i i-edit" aria-hidden="true" /> Edit
          </button>
          <button
            className="btn btn--danger"
            onClick={() => onDelete(item.id)}
            title="Delete"
          >
            <span className="i i-trash" aria-hidden="true" /> Delete
          </button>
        </div>
      </div>
    </article>
  );
}
