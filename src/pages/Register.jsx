import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate, Link } from 'react-router-dom'
import useRecipes from '../hooks/useRecipes'
import RecipeCard from '../components/RecipeCard'

function Register() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const { recipes, loading: recipesLoading } = useRecipes();

  const { user, signUp } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    if (password !== confirmPassword) {
      setError('Passwords do not match')
      setLoading(false)
      return
    }
    try {
      await signUp(email, password)
      navigate('/login')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h2>Register</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
        {error && <p className="error">{error}</p>}
        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
      {!user && (
        recipesLoading ? (
          <div className="recipe-list">
            <h3>Featured Recipes</h3>
            <p className="loading">Loading featured recipes...</p>
          </div>
        ) : recipes.length > 0 && (
          <div className="recipe-list">
            <h3>Featured Recipes</h3>
            <div className="grid">
              {recipes.slice(0, 4).map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} user={null} />
              ))}
            </div>
          </div>
        )
      )}
    </div>
  )
}

export default Register