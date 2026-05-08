import { Request, Response } from 'express'
import type { Database } from '../config'
import { supabase } from '../config'

type RecipeRow = Database['public']['Tables']['recipes']['Row']

const handleError = (res: Response, status: number, error: string) => {
  res.status(status).json({ success: false, error })
}

export const getAllRecipes = async (req: Request, res: Response) => {
  try {
    const { search } = req.query
    let query = supabase.from('recipes').select('*').order('created_at', { ascending: false })

    if (search) {
      query = query.or(`title.ilike.%${String(search)}%,ingredients.cs.{${String(search)}}`)
    }

    const { data, error } = await query

    if (error) throw error

    res.json({ success: true, data })
  } catch (error: any) {
    handleError(res, 500, error.message)
  }
}

export const getRecipeById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params

    const { data, error } = await supabase
      .from('recipes')
      .select('*')
      .eq('id', id)
      .single()

    if (error && error.code !== 'PGRST116') throw error // not found
    if (!data) return handleError(res, 404, 'Recipe not found')

    res.json({ success: true, data })
  } catch (error: any) {
    handleError(res, 500, error.message)
  }
}

export const createRecipe = async (req: Request, res: Response) => {
  try {
    const { title, ingredients, instructions, image_url, cook_time, servings } = req.body

    const userId = (req as any).user.id

    if (!title || !ingredients || !instructions) {
      return handleError(res, 400, 'Missing required fields: title, ingredients, instructions')
    }

    const { data, error } = await supabase
      .from('recipes')
      .insert({ title, ingredients, instructions, image_url, cook_time, servings, user_id: userId })
      .select()
      .single()

    if (error) throw error

    res.status(201).json({ success: true, data })
  } catch (error: any) {
    handleError(res, 500, error.message)
  }
}

export const updateRecipe = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const { title, ingredients, instructions, image_url, cook_time, servings } = req.body

    const userId = (req as any).user.id

    // Check ownership
    const { data: recipe } = await supabase
      .from('recipes')
      .select('user_id')
      .eq('id', id)
      .single()

    if (!recipe || recipe.user_id !== userId) {
      return handleError(res, 403, 'Not authorized to update this recipe')
    }

    const updateData: Partial<RecipeRow> = { title, ingredients, instructions, image_url, cook_time, servings }

    const { data, error } = await supabase
      .from('recipes')
      .update(updateData)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error

    res.json({ success: true, data })
  } catch (error: any) {
    handleError(res, 500, error.message)
  }
}

export const deleteRecipe = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const userId = (req as any).user.id

    // Check ownership
    const { data: recipe } = await supabase
      .from('recipes')
      .select('user_id')
      .eq('id', id)
      .single()

    if (!recipe || recipe.user_id !== userId) {
      return handleError(res, 403, 'Not authorized to delete this recipe')
    }

    const { error } = await supabase.from('recipes').delete().eq('id', id)

    if (error) throw error

    res.json({ success: true, message: 'Recipe deleted' })
  } catch (error: any) {
    handleError(res, 500, error.message)
  }
}

export const toggleFavorite = async (req: Request, res: Response) => {
  try {
    const { recipeId } = req.params
    const userId = (req as any).user.id

    // Check if favorite exists
    const { data: favorite } = await supabase
      .from('favorites')
      .select('recipe_id')
      .eq('user_id', userId)
      .eq('recipe_id', recipeId)
      .single()

    if (favorite) {
      // Remove favorite
      const { error } = await supabase
        .from('favorites')
        .delete()
        .eq('user_id', userId)
        .eq('recipe_id', recipeId)

      if (error) throw error

      res.json({ success: true, data: { favorited: false, message: 'Removed from favorites' } })
    } else {
      // Add favorite
      const { data, error } = await supabase
        .from('favorites')
        .insert({ user_id: userId, recipe_id: recipeId })
        .select()
        .single()

      if (error) throw error

      res.status(201).json({ success: true, data: { favorited: true, message: 'Added to favorites' } })
    }
  } catch (error: any) {
    handleError(res, 500, error.message)
  }
}