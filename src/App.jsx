import React from "react";
import RecipeCard from "./components/RecipeCard";
import "./App.css";

function App() {
  const recipes = [
    {
      name: "Spaghetti Bolognese",
      cookingTime: 40,
      difficulty: "Medium",
      description: "A rich tomato-based pasta dish with ground beef and herbs.",
      image: "https://via.placeholder.com/300x200?text=Spaghetti",
      ingredients: ["Spaghetti", "Ground Beef", "Tomatoes", "Garlic", "Onion"],
      dietaryTags: ["Non-Vegetarian"],
    },
    {
      name: "Veggie Stir Fry",
      cookingTime: 20,
      difficulty: "Easy",
      description: "Quick stir-fry with fresh vegetables and soy sauce.",
      dietaryTags: ["Vegetarian", "Vegan"],
    },
    {
      name: "Chicken Curry",
      cookingTime: 50,
      difficulty: "Hard",
      description: "Spicy Indian-style chicken curry with aromatic spices.",
      image: "https://via.placeholder.com/300x200?text=Chicken+Curry",
      ingredients: ["Chicken", "Curry Powder", "Tomatoes", "Onions"],
    },
    {
      name: "Gluten-Free Pancakes",
      cookingTime: 25,
      difficulty: "Easy",
      description: "Fluffy pancakes made with almond flour, perfect for GF diets.",
      image: "https://via.placeholder.com/300x200?text=Pancakes",
      dietaryTags: ["Gluten-Free", "Vegetarian"],
    },
  ];

  return (
    <div className="app">
      <h1>🍳 Recipe Collection</h1>
      <div className="card-container">
        {recipes.map((recipe, idx) => (
          <RecipeCard key={idx} {...recipe} />
        ))}
      </div>
    </div>
  );
}

export default App;