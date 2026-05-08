// Routes module placeholder
// Add recipe routes here, e.g., GET /recipes, POST /recipes

import express from 'express';

import {
  getAllRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe,
  toggleFavorite
} from '../controllers';

import { requireAuth } from '../middleware';

const router = express.Router();

router.get('/', (req, res) => {
  res.json({ message: 'API Routes ready' });
});

// Public recipes
router.get('/recipes', getAllRecipes);
router.get('/recipes/:id', getRecipeById);

// Protected recipes
router.post('/recipes', requireAuth, createRecipe);
router.put('/recipes/:id', requireAuth, updateRecipe);
router.delete('/recipes/:id', requireAuth, deleteRecipe);

// Protected favorites
router.post('/recipes/:id/favorite', requireAuth, toggleFavorite);

export { router };
