import React, { useState } from "react";
import { dishes } from "./data/mockDishes";
import Filters from "./components/Filters";
import DishList from "./components/DishList";
import IngredientModal from "./components/IngredientModal";

function App() {
  const [selectedCategory, setSelectedCategory] = useState("STARTER");
  const [searchTerm, setSearchTerm] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [selectedDishes, setSelectedDishes] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentDish, setCurrentDish] = useState(null);

  const handleAddDish = (id) => {
    setSelectedDishes((prev) => [...prev, id]);
  };

  const handleRemoveDish = (id) => {
    setSelectedDishes((prev) => prev.filter((dishId) => dishId !== id));
  };

  const handleViewIngredients = (dish) => {
    setCurrentDish(dish);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setCurrentDish(null);
    setIsModalOpen(false);
  };

  const filteredDishes = dishes
    .filter((dish) => dish.mealType === selectedCategory)
    .filter((dish) =>
      dish.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter((dish) => (vegOnly ? dish.type === "VEG" : true));

  return (
    <div className="App">
      <h1>ChefKart Menu</h1>
      <Filters
        activeCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        vegOnly={vegOnly}
        onVegOnlyChange={setVegOnly}
      />
      <DishList
        dishes={filteredDishes}
        selectedDishes={selectedDishes}
        onAddDish={handleAddDish}
        onRemoveDish={handleRemoveDish}
        onViewIngredients={handleViewIngredients}
      />
      {isModalOpen && currentDish && (
        <IngredientModal dish={currentDish} onClose={handleCloseModal} />
      )}
    </div>
  );
}

export default App;
