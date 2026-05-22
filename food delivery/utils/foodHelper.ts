export const getMockPrice = (category: string) => {
  const ranges = {
    Beef: [250, 450],
    Chicken: [180, 380],
    Seafood: [300, 550],
    Vegetarian: [150, 300],
    Cocktail: [150, 300],
    "Soft Drink": [60, 120],
  };
  const [min, max] = ranges[category as keyof typeof ranges] || [100, 400];
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

export const getMockRating = () =>
  parseFloat((Math.random() * 1 + 4).toFixed(1));
