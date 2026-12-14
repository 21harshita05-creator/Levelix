import React, { useState } from "react";
import "./GitHubSearch.css";

export default function GitHubSearch({ onSearch, loading = false, initialValue = "" }) {
  const [username, setUsername] = useState(initialValue);

  const submitSearch = (event) => {
    event.preventDefault();
    const value = username.trim();
    if (value && typeof onSearch === "function") onSearch(value);
  };

  return (
    <form className="lx-github-search" onSubmit={submitSearch}>
      <label htmlFor="lx-github-username">Find a developer on GitHub</label>
      <div className="lx-github-search-row">
        <span aria-hidden="true">⌕</span>
        <input id="lx-github-username" value={username} onChange={(event) => setUsername(event.target.value)} placeholder="Enter GitHub username" autoComplete="off" />
        <button type="submit" disabled={!username.trim() || loading}>{loading ? "Searching..." : "Search"}</button>
      </div>
      <small>Try a public GitHub username, for example: octocat</small>
    </form>
  );
}
