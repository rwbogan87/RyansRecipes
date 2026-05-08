import React from 'react';
import { useAuth } from '../context/AuthContext';
import RecipeCard from './RecipeCard';

const RecipeList = ({ recipes }) => {
  const { user } = useAuth()
  return (
    <div className="recipe-list">
      <h2>Recipes</h2>
      <div className="grid">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} user={user} />
        ))}
      </div>
    </div>
  );
};

export default RecipeList;