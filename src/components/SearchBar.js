import React from "react";

function SearchBar({ city, onCityChange, onSearch }) {
  return (
    <div className="search-bar">
      <input
        value={city}
        onChange={(e) => onCityChange(e.target.value)}
        placeholder="Search city..."
      />

      <button onClick={onSearch}>Search</button>
    </div>
  );
}

export default SearchBar;
