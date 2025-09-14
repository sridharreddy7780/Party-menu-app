import React from "react";

function DishCard({ dish, isSelected, onAddDish, onRemoveDish, onViewIngredients }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "10px",
        width: "220px",
      }}
    >
      <img src={dish.image} alt={dish.name} style={{ width: "100%", borderRadius: "8px" }} />
      <h3>{dish.name}</h3>
      <p>{dish.description}</p>
      <button
        onClick={() => (isSelected ? onRemoveDish(dish.id) : onAddDish(dish.id))}
        style={{
          backgroundColor: isSelected ? "#dc3545" : "#28a745",
          color: "white",
          border: "none",
          padding: "6px 12px",
          borderRadius: "4px",
          cursor: "pointer",
          marginRight: "5px",
        }}
      >
        {isSelected ? "Remove" : "Add"}
      </button>
      <button
        onClick={() => onViewIngredients(dish)}
        style={{
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          padding: "6px 12px",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Ingredients
      </button>
    </div>
  );
}

export default DishCard;
