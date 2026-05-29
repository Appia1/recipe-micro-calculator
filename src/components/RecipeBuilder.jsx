export default function RecipeBuilder({ ingredients, removeIngredient }) {
  return (
    <div>
      <h3>🥘 Ingredients</h3>

      {ingredients.length === 0 ? (
        <small>No ingredients added yet</small>
      ) : (
        ingredients.map((item, index) => (
          <div className="item" key={index}>
            <span>{item.description}</span>

            <button
              className="secondary"
              onClick={() => removeIngredient(index)}
            >
              ✕
            </button>
          </div>
        ))
      )}
    </div>
  );
}