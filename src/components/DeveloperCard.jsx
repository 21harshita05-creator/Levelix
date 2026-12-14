import React from "react";
import "./DeveloperCard.css";

export default function DeveloperCard({ developer, onRemove }) {
  if (!developer) return null;
  return (
    <article className="lx-developer-card">
      <div className="lx-developer-card-top">
        <img src={developer.avatar_url} alt={`${developer.login} avatar`} />
        <div><span className="lx-dev-label">GITHUB DEVELOPER</span><h3>{developer.name || developer.login}</h3><a href={developer.html_url} target="_blank" rel="noreferrer">@{developer.login}</a></div>
      </div>
      <p className="lx-dev-bio">{developer.bio || "This developer has not added a bio yet."}</p>
      <div className="lx-dev-stats"><div><strong>{Number(developer.public_repos || 0).toLocaleString()}</strong><span>Repositories</span></div><div><strong>{Number(developer.followers || 0).toLocaleString()}</strong><span>Followers</span></div><div><strong>{Number(developer.following || 0).toLocaleString()}</strong><span>Following</span></div></div>
      <div className="lx-dev-card-footer"><span>📍 {developer.location || "Location not shared"}</span><a href={developer.html_url} target="_blank" rel="noreferrer">View GitHub ↗</a></div>
      {onRemove && <button type="button" className="lx-dev-remove" onClick={() => onRemove(developer.id)} aria-label={`Remove ${developer.login}`}>×</button>}
    </article>
  );
}
