import { images } from "@/lib/images";

export type MenuCategory =
  | "burgers"
  | "wings"
  | "sides"
  | "drinks"
  | "desi";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price?: string;
  image?: string;
  category: MenuCategory;
  featured?: boolean;
};

export const MENU_CATEGORIES: { id: MenuCategory; label: string }[] = [
  { id: "burgers", label: "Burgers" },
  { id: "wings", label: "Wings" },
  { id: "sides", label: "Fries & Sides" },
  { id: "drinks", label: "Drinks" },
  { id: "desi", label: "Pakistani / Indian" },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "classic",
    name: "Jimmy's Classic",
    description:
      "Two smash patties, American cheese, shaved onion, pickles, special sauce, potato bun.",
    price: "$12",
    category: "burgers",
    featured: true,
    image: images.burgerClassic,
  },
  {
    id: "jalapeno",
    name: "Firehouse Jalapeño",
    description:
      "Pepper jack, crispy jalapeños, chipotle mayo, lettuce, tomato on a toasted brioche.",
    price: "$13",
    category: "burgers",
    featured: true,
    image: images.burgerJalapeno,
  },
  {
    id: "mushroom",
    name: "Truffle Mushroom Swiss",
    description:
      "Sautéed mushrooms, Swiss, truffle aioli, arugula — rich without the fuss.",
    price: "$14",
    category: "burgers",
    featured: true,
    image: images.burgerMushroom,
  },
  {
    id: "bbq-bacon",
    name: "BBQ Bacon Ranch",
    description: "Smoky BBQ, crispy bacon, ranch, onion strings, cheddar.",
    price: "$13",
    category: "burgers",
    image: images.burgerBbq,
  },
  {
    id: "wings-classic",
    name: "House Wings (10)",
    description:
      "Crispy jumbo wings tossed in your choice of buffalo, mango habanero, garlic parm, or Jimmy’s dry rub.",
    price: "$14",
    category: "wings",
    featured: true,
    image: images.wings,
  },
  {
    id: "wings-lb",
    name: "Party Wings Tray",
    description: "Feeds a crowd — perfect add-on for catering or game day.",
    price: "$48",
    category: "wings",
    image: images.wingsParty,
  },
  {
    id: "fries",
    name: "Seasoned Fries",
    description: "Hot, crisp, dusted with our signature spice blend.",
    price: "$5",
    category: "sides",
    image: images.fries,
  },
  {
    id: "loaded-fries",
    name: "Loaded Fries",
    description: "Cheese sauce, bacon bits, jalapeños, ranch drizzle.",
    price: "$9",
    category: "sides",
    featured: true,
    image: images.loadedFries,
  },
  {
    id: "onion-rings",
    name: "Onion Rings",
    description: "Beer-battered, served with comeback sauce.",
    price: "$7",
    category: "sides",
    image: images.onionRings,
  },
  {
    id: "soft-drink",
    name: "Fountain Drinks",
    description: "Coke products, iced tea, lemonade.",
    price: "$3",
    category: "drinks",
    image: images.fountainDrink,
  },
  {
    id: "lassi",
    name: "Mango Lassi",
    description: "Cool, creamy, and refreshing — pairs well with spicy karahi.",
    price: "$5",
    category: "drinks",
    featured: true,
    image: images.mangoLassi,
  },
  {
    id: "biryani",
    name: "Chicken Biryani",
    description:
      "Long-grain basmati, fragrant spices, tender chicken, raita & salad.",
    price: "$16",
    category: "desi",
    featured: true,
    image: images.biryani,
  },
  {
    id: "karahi",
    name: "Chicken Karahi",
    description:
      "Wok-seared in tomatoes, ginger, green chilies — finished with fresh cilantro.",
    price: "$17",
    category: "desi",
    featured: true,
    image: images.karahi,
  },
  {
    id: "haleem",
    name: "Beef Haleem (Weekend)",
    description: "Slow-cooked comfort — topped with fried onion & lemon.",
    price: "$14",
    category: "desi",
    image: images.haleem,
  },
  {
    id: "naan",
    name: "Garlic Naan",
    description: "Tandoor-style flatbread brushed with garlic butter.",
    price: "$4",
    category: "desi",
    image: images.naan,
  },
];

export const FEATURED_HOME_IDS = [
  "classic",
  "jalapeno",
  "mushroom",
  "biryani",
  "karahi",
  "wings-classic",
];
