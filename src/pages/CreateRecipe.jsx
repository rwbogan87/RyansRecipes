import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

function CreateRecipe() {
  const [formData, setFormData] = useState({
    title: '',
    ingredients: [''],
    instructions: '',
    image_url: '',
    cook_time: '',
    servings: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) throw new Error('Not authenticated')

      const res = await fetch('http://localhost:3001/api/recipes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.access_token}`
        },
        body: JSON.stringify(formData)
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Failed to create recipe')
      }

      navigate('/')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const addIngredient = () => {
    setFormData({
      ...formData,
      ingredients: [...formData.ingredients, '']
    })
  }

  const updateIngredient = (index, value) => {
    const newIngredients = [...formData.ingredients]
    newIngredients[index] = value
    setFormData({ ...formData, ingredients: newIngredients })
  }

  return (
    <div className="create-page">
      <h2>Create New Recipe</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
        />
        <div>
          <h3>Ingredients</h3>
          {formData.ingredients.map((ing, index) => (
            <input
              key={index}
              value={ing}
              onChange={(e) => updateIngredient(index, e.target.value)}
            />
          ))}
          <button type="button" onClick={addIngredient}>Add Ingredient</button>
        </div>
        <textarea
          placeholder="Instructions"
          value={formData.instructions}
          onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
          rows="10"
        />
        <input
          placeholder="Image URL"
          value={formData.image_url}
          onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
        />
        <input
          type="number"
          placeholder="Cook Time (minutes)"
          value={formData.cook_time}
          onChange={(e) => setFormData({ ...formData, cook_time: e.target.value })}
        />
        <input
          type="number"
          placeholder="Servings"
          value={formData.servings}
          onChange={(e) => setFormData({ ...formData, servings: e.target.value })}
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Creating...' : 'Create Recipe'}
        </button>
      </form>
      {error && <p className="error">{error}</p>}
    </div>
  )
}

export default CreateRecipe
