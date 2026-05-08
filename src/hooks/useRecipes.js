import { useState, useEffect, useCallback } from 'react';
import sampleRecipes from '../data/recipes.json';

/**
 * Custom hook for fetching recipes.
 * Fetches from http://localhost:3001/api/recipes.
 * Falls back to sample data in ../data/recipes.json if the API fails or returns empty.
 * 
 * @returns {{
 *   recipes: Array,     // Array of recipe objects
 *   loading: boolean,   // Loading state
 *   usingFallback: boolean, // Whether fallback data is being used
 *   refetch: Function   // Function to refetch recipes
 * }}
 */
function useRecipes() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [usingFallback, setUsingFallback] = useState(false);

  const fetchRecipes = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:3001/api/recipes');
      
      if (!response.ok) {
        throw new Error(`API request failed: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (!data || !Array.isArray(data) || data.length === 0) {
        throw new Error('No recipes returned from API');
      }
      
      setRecipes(data);
      setUsingFallback(false);
    } catch (error) {
      console.warn('Failed to fetch recipes from API, using fallback:', error.message);
      setRecipes(sampleRecipes);
      setUsingFallback(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRecipes();
  }, [fetchRecipes]);

  return {
    recipes,
    loading,
    usingFallback,
    refetch: fetchRecipes,
  };
}

export { useRecipes };
export default useRecipes;
