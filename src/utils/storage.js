const KEY = "recipes";

export const getRecipes = () => {
  return JSON.parse(localStorage.getItem(KEY)) || [];
};

export const saveRecipe = (recipe) => {
  const recipes = getRecipes();
  const newRecipe = {
    id: Date.now(),
    ...recipe,
  };

  recipes.push(newRecipe);
  localStorage.setItem(KEY, JSON.stringify(recipes));
};

export const deleteRecipe = (id) => {
  const recipes = getRecipes().filter((r) => r.id !== id);
  localStorage.setItem(KEY, JSON.stringify(recipes));
};

export const updateRecipe = (updated) => {
  const recipes = getRecipes().map((r) =>
    r.id === updated.id ? updated : r
  );
  localStorage.setItem(KEY, JSON.stringify(recipes));
};