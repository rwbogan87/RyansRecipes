import React from 'react';
import { Link } from 'react-router-dom';

const RecipeCard = ({ recipe }) => {
  return (
    <div className="recipe-card">
      <img src={recipe.image} alt={recipe.title} />
      <div className="recipe-card-content">
        <h3>{recipe.title}</h3>
        <p className="recipe-description">{recipe.description}</p>
        <div className="recipe-meta">
          <span className="prep-time">⏱️ {recipe.prepTime} min</span>
          <span className="difficulty">{recipe.difficulty}</span>
        </div>
        <Link to={`/recipe/${recipe.id}`} className="view-recipe-btn">
          View Recipe
        </Link>
      </div>
    </div>
  );
};

export default RecipeCard;
