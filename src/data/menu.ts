import { ImageSourcePropType } from 'react-native';
export type Product = {
  id: string;
  name: string;
  price: number;
  category: 'Snacks' | 'Drinks';
  image: ImageSourcePropType;
};
export const menu: Product[] = [
  {
    id: 'NachoBites',
    name: 'Nacho Bites',
    price: 7,
    category: 'Snacks',
    image: require('../assets/nacho-bites.png'),
  },
  {
    id: 'SeaSaltPopcorn',
    name: 'Sea Salt Popcorn',
    price: 4,
    category: 'Snacks',
    image: require('../assets/sea-salt-popcorn.png'),
  },
  {
    id: 'CheeseCrackers',
    name: 'Cheese Crackers',
    price: 5,
    category: 'Snacks',
    image: require('../assets/cheese-crackers.png'),
  },
  {
    id: 'MiniPretzels',
    name: 'Mini Pretzels',
    price: 5,
    category: 'Snacks',
    image: require('../assets/mini-pretzels.png'),
  },
  {
    id: 'MozzarellaSticks',
    name: 'Mozzarella Sticks',
    price: 8,
    category: 'Snacks',
    image: require('../assets/mozzarella-sticks.png'),
  },
  {
    id: 'SweetPotatoFries',
    name: 'Sweet Potato Fries',
    price: 6,
    category: 'Snacks',
    image: require('../assets/sweet-potato-fries.png'),
  },
  {
    id: 'ChickenBites',
    name: 'Chicken Bites',
    price: 9,
    category: 'Snacks',
    image: require('../assets/chicken-bites.png'),
  },
  {
    id: 'OnionRings',
    name: 'Onion Rings',
    price: 6,
    category: 'Snacks',
    image: require('../assets/onion-rings.png'),
  },
  {
    id: 'HummusAndPita',
    name: 'Hummus & Pita',
    price: 7,
    category: 'Snacks',
    image: require('../assets/hummus-and-pita.png'),
  },
  {
    id: 'MixedNuts',
    name: 'Mixed Nuts',
    price: 5,
    category: 'Snacks',
    image: require('../assets/mixed-nuts.png'),
  },
  {
    id: 'ChocolateBrownie',
    name: 'Chocolate Brownie',
    price: 6,
    category: 'Snacks',
    image: require('../assets/chocolate-brownie.png'),
  },
  {
    id: 'BerryCheesecake',
    name: 'Berry Cheesecake',
    price: 7,
    category: 'Snacks',
    image: require('../assets/berry-cheesecake.png'),
  },
  {
    id: 'BerryFizz',
    name: 'Berry Fizz',
    price: 8,
    category: 'Drinks',
    image: require('../assets/berry-fizz.png'),
  },
  {
    id: 'CitrusSparkler',
    name: 'Citrus Sparkler',
    price: 7,
    category: 'Drinks',
    image: require('../assets/citrus-sparkler.png'),
  },
  {
    id: 'IcedTea',
    name: 'Iced Tea',
    price: 5,
    category: 'Drinks',
    image: require('../assets/iced-tea.png'),
  },
  {
    id: 'StillWater',
    name: 'Still Water',
    price: 3,
    category: 'Drinks',
    image: require('../assets/still-water.png'),
  },
  {
    id: 'TropicalCooler',
    name: 'Tropical Cooler',
    price: 8,
    category: 'Drinks',
    image: require('../assets/tropical-cooler.png'),
  },
  {
    id: 'MintLemonade',
    name: 'Mint Lemonade',
    price: 6,
    category: 'Drinks',
    image: require('../assets/mint-lemonade.png'),
  },
  {
    id: 'IcedLatte',
    name: 'Iced Latte',
    price: 6,
    category: 'Drinks',
    image: require('../assets/iced-latte.png'),
  },
  {
    id: 'CherrySpritz',
    name: 'Cherry Spritz',
    price: 7,
    category: 'Drinks',
    image: require('../assets/cherry-spritz.png'),
  },
];
const offers = [
  [10, 20, 18, 20],
  [4, 20, 17, 25],
  [0, 30, 12, 25],
  [8, 20, 14, 20],
  [6, 25, 13, 20],
  [7, 20, 19, 25],
  [5, 25, 16, 25],
];
export function dailyOffers(date = new Date()) {
  const [snack, snackDiscount, drink, drinkDiscount] = offers[date.getDay()];
  return [
    { product: menu[snack], discount: snackDiscount },
    { product: menu[drink], discount: drinkDiscount },
  ];
}
export function unitPrice(id: string, date = new Date()) {
  const product = menu.find(item => item.id === id);
  if (!product) return 0;
  const offer = dailyOffers(date).find(item => item.product.id === id);
  return (
    Math.round(product.price * (1 - (offer?.discount ?? 0) / 100) * 100) / 100
  );
}
