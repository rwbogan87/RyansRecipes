import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import RecipeList from './components/RecipeList';
import RecipeDetail from './components/RecipeDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import CreateRecipe from './pages/CreateRecipe';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';
import useRecipes from './hooks/useRecipes';

function App() {
  const { user, signOut } = useAuth();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterDifficulty, setFilterDifficulty] = useState('All');
  const { recipes, loading, usingFallback } = useRecipes();



  const filteredRecipes = Array.isArray(recipes)
    ? recipes.filter(recipe => {
        const matchesSearch =
          recipe.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          recipe.description?.toLowerCase().includes(searchTerm.toLowerCase());
        
        const matchesDifficulty =
          filterDifficulty === 'All' || recipe.difficulty === filterDifficulty;

        return matchesSearch && matchesDifficulty;
      })
    : [];

  return (
    <Router>
      <div className="app">
        <header className="app-header">
          <h1>🍳 Ryan's Recipes</h1>
          <nav className="auth-nav">
            {user ? (
              <>
                <span>Welcome, {user.email}</span>
                <Link to="/create">Create Recipe</Link>
                <button onClick={signOut}>Logout</button>
              </>
            ) : (
              <>
                <Link to="/login">Login</Link>
                <Link to="/register">Register</Link>
              </>
            )}
          </nav>
          <p className="tagline">Delicious recipes for every occasion</p>
          {usingFallback && <span className="sample-badge">Demo Mode</span>}
        </header>

        <Routes>
          <Route
            path="/"
            element={
              <>
                <div className="filters">
                  <input
                    type="text"
                    placeholder="Search recipes..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input"
                  />
                  <select
                    value={filterDifficulty}
                    onChange={(e) => setFilterDifficulty(e.target.value)}
                    className="difficulty-filter"
                  >
                    <option value="All">All Difficulties</option>
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>

                {loading ? (
                  <p className="loading">Loading recipes...</p>
                ) : (
                  <RecipeList recipes={filteredRecipes} />
                )}
              </>
            }
          />

          <Route path="/recipe/:id" element={<RecipeDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/create" element={<ProtectedRoute><CreateRecipe /></ProtectedRoute>} />
        </Routes>

        <footer className="app-footer">
          <p>© 2026 Ryan's Recipes. Made with ❤️ and React</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;