import React from "react";
import "./career-admin.css"; // styles below
const API = "https://api.ainfotech.com.np";

export default function CareerCard({ item, onEdit, onDelete }) {
  const posted = item.posted_at ? new Date(item.posted_at).toLocaleDateString() : "";
  const deadline = item.deadline_at ? new Date(item.deadline_at).toLocaleDateString() : "";
  const img = item.cover_image ? `${API}${item.cover_image}` : null;

  return (
    <article className="job-card">
      <div className="job-card__thumb">
        {img ? <img src={img} alt={item.title} loading="lazy" /> : <div className="job-card__thumb--empty">No Image</div>}
      </div>

      <div className="job-card__body">
        <div className="job-card__tags">
          {item.employment_type && <span className="chip">{item.employment_type}</span>}
          {item.level && <span className="chip chip--muted">{item.level}</span>}
          {item.category && <span className="chip chip--muted">{item.category}</span>}
        </div>

        <h3 className="job-card__title">{item.title}</h3>
        <p className="job-card__excerpt">{item.excerpt}</p>

        {(posted || deadline) && (
          <div className="job-card__dates">
            {posted && <>Posted: {posted}</>}
            {posted && deadline && " · "}
            {deadline && <>Deadline: {deadline}</>}
          </div>
        )}

        <div className="job-card__actions">
          <button className="btn btn--ghost" onClick={() => onEdit(item)}>Edit</button>
          <button className="btn btn--danger" onClick={() => onDelete(item.id)}>Delete</button>
        </div>
      </div>
    </article>
  );
}
