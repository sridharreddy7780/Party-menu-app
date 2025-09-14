import React from "react";

const categories = ["STARTER", "MAIN COURSE", "SIDES", "DESSERT"];

function Filters({ activeCategory, onCategoryChange, searchTerm, onSearchChange, vegOnly, onVegOnlyChange }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <div>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            style={{
              marginRight: "10px",
              backgroundColor: activeCategory === cat ? "#007bff" : "#ccc",
              color: "white",
              padding: "8px 16px",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            {cat}
          </button>
        ))}
      </div>
      <div style={{ marginTop: "10px" }}>
        <input
          type="text"
          placeholder="Search dishes..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          style={{ padding: "6px", width: "200px", marginRight: "10px" }}
        />
        <label>
          <input
            type="checkbox"
            checked={vegOnly}
            onChange={(e) => onVegOnlyChange(e.target.checked)}
            style={{ marginRight: "5px" }}
          />
          Veg Only
        </label>
      </div>
    </div>
  );
}

export default Filters;
