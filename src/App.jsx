import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import RecipeList from './components/RecipeList';
import RecipeDetail from './components/RecipeDetail';
import recipesData from './data/recipes.json';
import './App.css';

function App() {
  const [recipes, setRecipes] = useState(recipesData);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDifficulty, setFilterDifficulty] = useState('All');

  // Filter recipes based on search and difficulty
  const filteredRecipes = recipes.filter(recipe => {
    const matchesSearch = recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         recipe.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDifficulty = filterDifficulty === 'All' || recipe.difficulty === filterDifficulty;
    return matchesSearch && matchesDifficulty;
  });

  return (
    <Router>
      <div className="app">
        <header className="app-header">
          <h1>🍳 Ryan's Recipes</h1>
          <p className="tagline">Delicious recipes for every occasion</p>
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
                <RecipeList recipes={filteredRecipes} />
              </>
            } 
          />
          <Route 
            path="/recipe/:id" 
            element={<RecipeDetail recipes={recipes} />} 
          />
        </Routes>

        <footer className="app-footer">
          <p>© 2026 Ryan's Recipes. Made with ❤️ and React</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
