export default function MacroSummary({ totals, servings }) {
  return (
    <div>
      <h2>Macros</h2>
      <p>Calories: {(totals.calories / servings).toFixed(2)}</p>
      <p>Protein: {(totals.protein / servings).toFixed(2)}g</p>
      <p>Carbs: {(totals.carbs / servings).toFixed(2)}g</p>
      <p>Fat: {(totals.fat / servings).toFixed(2)}g</p>
    </div>
  );
}