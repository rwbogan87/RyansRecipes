import React from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';

const RecipeCard = ({ recipe, user }) => {
  const handleDelete = async (recipeId) => {
    if (!confirm('Are you sure you want to delete this recipe?')) return;
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const res = await fetch(`http://localhost:3001/api/recipes/${recipeId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${session.access_token}`
        }
      });
      if (res.ok) {
        window.location.reload();
      } else {
        alert('Failed to delete recipe');
      }
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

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
        {user && recipe.user_id === user.id && (
          <div className="recipe-actions">
            <Link to={`/edit/${recipe.id}`} className="edit-btn">Edit</Link>
            <button className="delete-btn" onClick={() => handleDelete(recipe.id)}>Delete</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipeCard;
