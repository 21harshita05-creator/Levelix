import React, { useEffect, useState } from "react";
import "./SearchBar.css";

export default function SearchBar({ onSearch, placeholder = "Search community discussions...", delay = 350 }) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      if (typeof onSearch === "function") onSearch(query.trim());
    }, delay);
    return () => clearTimeout(timer);
  }, [query, delay, onSearch]);

  const clearSearch = () => {
    setQuery("");
    if (typeof onSearch === "function") onSearch("");
  };

  return (
    <div className="lx-search-wrap">
      <span className="lx-search-icon" aria-hidden="true">⌕</span>
      <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={placeholder} aria-label="Search" />
      {query && <button type="button" className="lx-search-clear" onClick={clearSearch} aria-label="Clear search">×</button>}
    </div>
  );
}
