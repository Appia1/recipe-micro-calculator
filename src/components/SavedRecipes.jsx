import { useEffect, useState } from "react";
import { getRecipes, deleteRecipe } from "../utils/storage";

export default function SavedRecipes({ onLoad }) {
  const [recipes, setRecipes] = useState([]);

  // 📂 Load from localStorage on mount
  useEffect(() => {
    setRecipes(getRecipes());
  }, []);

  // 🔄 Refresh list after delete
  const refresh = () => {
    setRecipes(getRecipes());
  };

  // ❌ Delete recipe
  const handleDelete = (id) => {
    deleteRecipe(id);
    refresh();
  };

  return (
    <div className="card">
      <h3>💾 Saved Recipes</h3>

      {recipes.length === 0 ? (
        <small>No saved recipes yet</small>
      ) : (
        recipes.map((recipe) => (
          <div className="item" key={recipe.id}>
            <div>
              <strong>{recipe.name}</strong>
              <br />
              <small>
                {recipe.ingredients?.length || 0} ingredients •{" "}
                {recipe.servings || 1} servings
              </small>
            </div>

            <div style={{ display: "flex", gap: "6px" }}>
              <button
                className="secondary"
                onClick={() => onLoad(recipe)}
              >
                Load
              </button>

              <button onClick={() => handleDelete(recipe.id)}>
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}