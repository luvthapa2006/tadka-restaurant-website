export type Category = "Starters" | "Main Course" | "Desserts" | "Beverages";

export interface Dish {
  id: string;
  category: Category;
  name: string;
  description: string;
  price: number;
  image: string;
  featured?: boolean;
}

export const dishes: Dish[] = [
  {
    id: "1",
    category: "Starters",
    name: "Paneer Tikka",
    description: "Marinated cottage cheese skewers grilled to perfection.",
    price: 320,
    image: "https://i.ibb.co/rK5s5FgY/paneer-tikka.jpg",
    featured: true,
  },
  {
    id: "2",
    category: "Starters",
    name: "Samosa Chaat",
    description: "Crispy samosas topped with chutneys, yogurt and spices.",
    price: 180,
    image: "https://i.ibb.co/jvHsR3Rv/samosa.jpg",
    featured: true,
  },
  {
    id: "3",
    category: "Main Course",
    name: "Butter Chicken",
    description: "Creamy tomato-based curry with tender chicken pieces.",
    price: 480,
    image: "https://i.ibb.co/hFQ3K1ck/butter-chicken.jpg",
    featured: true,
  },
  {
    id: "4",
    category: "Main Course",
    name: "Veg Biryani",
    description: "Aromatic basmati rice cooked with vegetables and spices.",
    price: 420,
    image: "https://i.ibb.co/M3Q8r4f/veg-biryani.jpg",
    featured: true,
  },
  {
    id: "5",
    category: "Desserts",
    name: "Gulab Jamun",
    description: "Soft milk-solid dumplings soaked in cardamom syrup.",
    price: 160,
    image: "https://i.ibb.co/gFMZqzBg/gulab-jamun.jpg",
    featured: true,
  },
  {
    id: "6",
    category: "Beverages",
    name: "Mango Lassi",
    description: "Refreshing mango and yogurt blend.",
    price: 150,
    image: "https://i.ibb.co/Jwx736g5/mango-shake.jpg",
    featured: true,
  },
  {
    id: "7",
    category: "Desserts",
    name: "Rasmalai",
    description: "Cottage cheese dumplings in saffron-scented milk.",
    price: 180,
    image: "https://i.ibb.co/Wpfy4x1z/rash-malai.png",
  },
  {
    id: "8",
    category: "Starters",
    name: "Aloo Tikki",
    description: "Spiced potato patties served with chutneys.",
    price: 160,
    image: "https://i.ibb.co/k2Xv4VLw/aloo-tik.jpg",
  },
  {
    id: "9",
    category: "Main Course",
    name: "Palak Paneer",
    description: "Spinach gravy with soft paneer cubes.",
    price: 440,
    image: "https://i.ibb.co/nsJsC3nR/palak-panneer.jpg",
  },
  {
    id: "10",
    category: "Beverages",
    name: "Masala Chai",
    description: "Spiced Indian tea with milk.",
    price: 90,
    image: "https://i.ibb.co/4Rgb4S8n/chai.jpg",
  },
];

export const categories: Category[] = [
  "Starters",
  "Main Course",
  "Desserts",
  "Beverages",
];
