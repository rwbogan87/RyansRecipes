import React from 'react';
import { useParams, Link } from 'react-router-dom';

const RecipeDetail = ({ recipes }) => {
  const { id } = useParams();
  const recipe = recipes.find(r => r.id === parseInt(id));

  if (!recipe) {
    return (
      <div className="recipe-detail">
        <h2>Recipe not found</h2>
        <Link to="/">Back to Recipes</Link>
      </div>
    );
  }

  return (
    <div className="recipe-detail">
      <Link to="/" className="back-link">← Back to Recipes</Link>
      <h1>{recipe.title}</h1>
      <img src={recipe.image} alt={recipe.title} className="detail-image" />
      
      <div className="recipe-info">
        <div className="info-item">
          <strong>Prep Time:</strong> {recipe.prepTime} minutes
        </div>
        <div className="info-item">
          <strong>Cook Time:</strong> {recipe.cookTime} minutes
        </div>
        <div className="info-item">
          <strong>Servings:</strong> {recipe.servings}
        </div>
        <div className="info-item">
          <strong>Difficulty:</strong> {recipe.difficulty}
        </div>
      </div>

      <div className="recipe-section">
        <h2>Description</h2>
        <p>{recipe.description}</p>
      </div>

      <div className="recipe-section">
        <h2>Ingredients</h2>
        <ul className="ingredients-list">
          {recipe.ingredients.map((ingredient, index) => (
            <li key={index}>{ingredient}</li>
          ))}
        </ul>
      </div>

      <div className="recipe-section">
        <h2>Instructions</h2>
        <ol className="instructions-list">
          {recipe.instructions.map((instruction, index) => (
            <li key={index}>{instruction}</li>
          ))}
        </ol>
      </div>
    </div>
  );
};

export default RecipeDetail;
