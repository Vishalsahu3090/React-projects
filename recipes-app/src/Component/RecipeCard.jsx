import { useState } from "react";
import "./RecipeCard.css";
import { Link } from "react-router-dom";


export default function RecipeCard({ recipe }) {

  return (
  
    <div className="recipe-card">
      <img src={recipe.image} alt={recipe.name} className="recipe-image" />
      <div className="recipe-content">
        <h2 className="recipe-title">{recipe.name}</h2>
        <p className="recipe-meta">
          <strong>Cuisine:</strong> {recipe.cuisine} | <strong>Difficulty:</strong> {recipe.difficulty}
        </p>
        <p className="recipe-meta">
          <strong>Prep Time:</strong> {recipe.prepTimeMinutes} min | <strong>Cook Time:</strong> {recipe.cookTimeMinutes} min
        </p>
        <p className="recipe-meta">
          <strong>Servings:</strong> {recipe.servings} | <strong>Calories:</strong> {recipe.caloriesPerServing} kcal
        </p>
        <p className="recipe-rating">⭐ {recipe.rating} ({recipe.reviewCount} reviews)</p>
        <p className="recipe-tags">Tags: {recipe.tags.join(", ")} | Meal: {recipe.mealType.join(", ")}</p>
        <p className="recipe-user">Shared by user #{recipe.userId}</p>
        <br />
        <Link to={`/singlerecipe/${recipe.id}`} className="Get-Details-btn">Get Details</Link>
      </div>
    </div>
  );
}
