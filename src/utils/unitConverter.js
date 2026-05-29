export const convertToGrams = (value, unit) => {
  const conversions = {
    g: 1,
    oz: 28.35,
    cup: 240,
    tbsp: 15
  };

  return value * (conversions[unit] || 1);
};