import { useState } from "react";
import IngredientSearch from "./components/IngredientSearch";
import RecipeBuilder from "./components/RecipeBuilder";
import MacroSummary from "./components/MacroSummary";
import SavedRecipes from "./components/SavedRecipes";
import { saveRecipe } from "./utils/storage";

export default function App() {
  const [ingredients, setIngredients] = useState([]);
  const [servings, setServings] = useState(1);
  const [recipeName, setRecipeName] = useState("");

  const addIngredient = (item) => {
    setIngredients([...ingredients, item]);
  };

  const removeIngredient = (index) => {
    setIngredients(ingredients.filter((_, i) => i !== index));
  };

  const totals = ingredients.reduce(
    (acc) => ({
      calories: acc.calories + 100,
      protein: acc.protein + 10,
      carbs: acc.carbs + 15,
      fat: acc.fat + 5,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  const handleSave = () => {
    saveRecipe({
      id: Date.now(),
      name: recipeName || "Untitled Recipe",
      ingredients,
      servings,
      totals,
    });

    alert("Saved!");
  };

  const handleLoad = (recipe) => {
    setIngredients(recipe.ingredients || []);
    setServings(recipe.servings || 1);
    setRecipeName(recipe.name || "");
  };

  return (
    <div className="container">

      <h1>🍲 Recipe Macro Dashboard</h1>

      {/* TOP INPUT SECTION */}
      <div className="grid">

        <div className="card">
          <h3>Recipe Name</h3>
          <input
            placeholder="e.g. Chicken Rice Bowl"
            value={recipeName}
            onChange={(e) => setRecipeName(e.target.value)}
          />
        </div>

        <div className="card">
          <h3>Servings</h3>
          <p>{servings}</p>
          <input
            type="range"
            min="1"
            max="20"
            value={servings}
            onChange={(e) => setServings(Number(e.target.value))}
          />
        </div>

      </div>

      {/* MAIN DASHBOARD GRID */}
      <div className="grid">

        <div className="card">
          <h3>🔍 Ingredients</h3>
          <IngredientSearch onAdd={addIngredient} />
        </div>

        <div className="card">
          <h3>🥘 Recipe Builder</h3>
          <RecipeBuilder
            ingredients={ingredients}
            removeIngredient={removeIngredient}
          />
        </div>

        <div className="card">
          <h3>📊 Macro Summary</h3>
          <MacroSummary totals={totals} servings={servings} />
        </div>

        <div className="card">
          <h3>💾 Save Recipe</h3>
          <button onClick={handleSave}>Save</button>
        </div>

      </div>

      {/* SAVED RECIPES FULL WIDTH */}
      <div className="card" style={{ marginTop: "16px" }}>
        <h3>📂 Saved Recipes</h3>
        <SavedRecipes onLoad={handleLoad} />
      </div>

    </div>
  );
}