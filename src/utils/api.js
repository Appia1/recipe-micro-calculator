const API_KEY = import.meta.env.VITE_USDA_API_KEY;

export const searchIngredients = async (query) => {
  const res = await fetch(
    `https://api.nal.usda.gov/fdc/v1/foods/search?query=${query}&api_key=${API_KEY}`
  );

  const data = await res.json();
  return data.foods || [];
};