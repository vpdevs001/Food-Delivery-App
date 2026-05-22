export interface Meal {
  name: string;
  image: string;
  category: string;
  price: number;
  rating: number;
  isVeg: boolean;
}
const staticMeals: Meal[] = [
  {
    name: "Cheesy Pepperoni Pizza",
    image: "https://www.themealdb.com/images/media/meals/1549542877.jpg",
    category: "Pizza",
    price: 13.99,
    rating: 4.8,
    isVeg: false,
  },
  {
    name: "Classic Burger",
    image: "https://www.themealdb.com/images/media/meals/wvpsxx1468256321.jpg",
    category: "Burger",
    price: 10.49,
    rating: 4.6,
    isVeg: false,
  },
  {
    name: "Spicy Chicken Wings",
    image: "https://www.themealdb.com/images/media/meals/txsupu1511815755.jpg",
    category: "Wings",
    price: 11.99,
    rating: 4.7,
    isVeg: false,
  },
  {
    name: "Veggie Pasta",
    image:
      "https://www.budgetbytes.com/wp-content/uploads/2021/07/Quick-Veggie-Pasta-fork.jpg",
    category: "Pasta",
    price: 12.29,
    rating: 4.5,
    isVeg: true,
  },
  {
    name: "Sushi Platter",
    image: "https://www.themealdb.com/images/media/meals/g046bb1663960946.jpg",
    category: "Sushi",
    price: 18.99,
    rating: 4.9,
    isVeg: false,
  },
  {
    name: "Grilled Salmon",
    image: "https://www.themealdb.com/images/media/meals/1548772327.jpg",
    category: "Seafood",
    price: 16.99,
    rating: 4.7,
    isVeg: false,
  },
  {
    name: "Breakfast Pancakes",
    image: "https://www.themealdb.com/images/media/meals/rwuyqx1511383174.jpg",
    category: "Breakfast",
    price: 9.99,
    rating: 4.4,
    isVeg: true,
  },
  {
    name: "Beef Steak",
    image:
      "https://assets.bonappetit.com/photos/57acd083f1c801a1038bc7bd/1:1/w_2560%2Cc_limit/toasted-garlic-beef-stock.jpg",
    category: "Steak",
    price: 19.49,
    rating: 4.8,
    isVeg: false,
  },
  {
    name: "Caesar Salad",
    image: "https://www.themealdb.com/images/media/meals/llcbn01574260722.jpg",
    category: "Salad",
    price: 8.99,
    rating: 4.3,
    isVeg: false,
  },
  {
    name: "Fish Tacos",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDwh4tXoBCQYJr3oqZlH88Vy7i0Xtc2g970Q&s",
    category: "Tacos",
    price: 12.79,
    rating: 4.6,
    isVeg: false,
  },
];
export async function fetchMeals(): Promise<Meal[]> {
  return staticMeals;
}
