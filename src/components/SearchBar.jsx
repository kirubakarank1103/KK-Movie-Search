import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form className="search-wrap" onSubmit={handleSubmit}>
      <input
        className="search-input"
        type="text"
        placeholder="Search movies... (e.g. Avengers, Inception)"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        autoFocus
      />
      <button className="search-btn" type="submit">
        🔍 Search
      </button>
    </form>
  );
}