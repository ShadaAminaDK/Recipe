import React from "react";
import "./RecipeCard.css";

function RecipeCard({
  name,
  cookingTime,
  difficulty,
  description,
  image,
  ingredients,
  dietaryTags,
}) {
  // Difficulty colors
  const difficultyColors = {
    Easy: "green",
    Medium: "orange",
    Hard: "red",
  };

  return (
    <div className="recipe-card">
      {/* Image with fallback */}
      <img
        src={image || "https://via.placeholder.com/300x200?text=No+Image"}
        alt={name}
        className="recipe-img"
      />

      <h2>{name}</h2>
      <p><strong>Cooking Time:</strong> {cookingTime} mins</p>
      <p style={{ color: difficultyColors[difficulty] || "gray" }}>
        <strong>Difficulty:</strong> {difficulty}
      </p>
      <p className="desc">{description}</p>

      {/* Conditional rendering */}
      {ingredients && ingredients.length > 0 && (
        <div>
          <strong>Ingredients:</strong>
          <ul>
            {ingredients.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      {dietaryTags && dietaryTags.length > 0 && (
        <div className="tags">
          {dietaryTags.map((tag, idx) => (
            <span key={idx} className="tag">{tag}</span>
          ))}
        </div>
      )}
    </div>
  );
}

export default RecipeCard;