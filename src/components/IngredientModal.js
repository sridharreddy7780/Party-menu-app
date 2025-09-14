import React from "react";

function IngredientModal({ dish, onClose }) {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "8px",
          width: "400px",
        }}
      >
        <h2>{dish.name}</h2>
        <p>{dish.description}</p>
        <h4>Ingredients:</h4>
        <ul>
          {dish.ingredients.map((ing, index) => (
            <li key={index}>
              {ing.name}: {ing.quantity}
            </li>
          ))}
        </ul>
        <button
          onClick={onClose}
          style={{
            marginTop: "10px",
            backgroundColor: "#dc3545",
            color: "white",
            border: "none",
            padding: "6px 12px",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default IngredientModal;
