import React from "react";
import DishCard from "./DishCard";

function DishList({ dishes, selectedDishes, onAddDish, onRemoveDish, onViewIngredients }) {
  if (dishes.length === 0) return <p>No dishes found.</p>;

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
      {dishes.map((dish) => (
        <DishCard
          key={dish.id}
          dish={dish}
          isSelected={selectedDishes.includes(dish.id)}
          onAddDish={onAddDish}
          onRemoveDish={onRemoveDish}
          onViewIngredients={onViewIngredients}
        />
      ))}
    </div>
  );
}

export default DishList;
