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
    image: require('../iomhanna/greim-nacho.png'),
  },
  {
    id: 'SeaSaltPopcorn',
    name: 'Sea Salt Popcorn',
    price: 4,
    category: 'Snacks',
    image: require('../iomhanna/gran-rosta-salann-farraige.png'),
  },
  {
    id: 'CheeseCrackers',
    name: 'Cheese Crackers',
    price: 5,
    category: 'Snacks',
    image: require('../iomhanna/brioscai-cais.png'),
  },
  {
    id: 'MiniPretzels',
    name: 'Mini Pretzels',
    price: 5,
    category: 'Snacks',
    image: require('../iomhanna/pretzels-beaga.png'),
  },
  {
    id: 'MozzarellaSticks',
    name: 'Mozzarella Sticks',
    price: 8,
    category: 'Snacks',
    image: require('../iomhanna/batai-mozzarella.png'),
  },
  {
    id: 'SweetPotatoFries',
    name: 'Sweet Potato Fries',
    price: 6,
    category: 'Snacks',
    image: require('../iomhanna/scealloga-baitata-milse.png'),
  },
  {
    id: 'ChickenBites',
    name: 'Chicken Bites',
    price: 9,
    category: 'Snacks',
    image: require('../iomhanna/greim-sicin.png'),
  },
  {
    id: 'OnionRings',
    name: 'Onion Rings',
    price: 6,
    category: 'Snacks',
    image: require('../iomhanna/fainni-oinniun.png'),
  },
  {
    id: 'HummusAndPita',
    name: 'Hummus & Pita',
    price: 7,
    category: 'Snacks',
    image: require('../iomhanna/hummus-agus-pita.png'),
  },
  {
    id: 'MixedNuts',
    name: 'Mixed Nuts',
    price: 5,
    category: 'Snacks',
    image: require('../iomhanna/cnonna-measctha.png'),
  },
  {
    id: 'ChocolateBrownie',
    name: 'Chocolate Brownie',
    price: 6,
    category: 'Snacks',
    image: require('../iomhanna/brabhnai-seacled.png'),
  },
  {
    id: 'BerryCheesecake',
    name: 'Berry Cheesecake',
    price: 7,
    category: 'Snacks',
    image: require('../iomhanna/culaith-caise-caora.png'),
  },
  {
    id: 'BerryFizz',
    name: 'Berry Fizz',
    price: 8,
    category: 'Drinks',
    image: require('../iomhanna/caora-suilini.png'),
  },
  {
    id: 'CitrusSparkler',
    name: 'Citrus Sparkler',
    price: 7,
    category: 'Drinks',
    image: require('../iomhanna/sitrias-spreach.png'),
  },
  {
    id: 'IcedTea',
    name: 'Iced Tea',
    price: 5,
    category: 'Drinks',
    image: require('../iomhanna/tae-reoite.png'),
  },
  {
    id: 'StillWater',
    name: 'Still Water',
    price: 3,
    category: 'Drinks',
    image: require('../iomhanna/uisce-ciuin.png'),
  },
  {
    id: 'TropicalCooler',
    name: 'Tropical Cooler',
    price: 8,
    category: 'Drinks',
    image: require('../iomhanna/fuaraitheoir-tropaiceach.png'),
  },
  {
    id: 'MintLemonade',
    name: 'Mint Lemonade',
    price: 6,
    category: 'Drinks',
    image: require('../iomhanna/liomanaid-mhinte.png'),
  },
  {
    id: 'IcedLatte',
    name: 'Iced Latte',
    price: 6,
    category: 'Drinks',
    image: require('../iomhanna/latte-reoite.png'),
  },
  {
    id: 'CherrySpritz',
    name: 'Cherry Spritz',
    price: 7,
    category: 'Drinks',
    image: require('../iomhanna/silin-silini.png'),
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
