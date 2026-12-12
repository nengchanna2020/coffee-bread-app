// The menu lives in this file for now.
// Later we can load it from an online database instead.
// To change the menu, edit the list below and save: the app reloads by itself.

export type Category = 'coffee' | 'bread';

export type OptionGroup = {
  name: string; // e.g. "Size"
  choices: { label: string; extraPrice: number }[];
};

export type MenuItem = {
  id: string;
  name: string;
  category: Category;
  price: number; // base price in dollars
  emoji: string; // stand-in for a photo until we add real pictures
  description: string;
  options: OptionGroup[];
};

const coffeeOptions: OptionGroup[] = [
  {
    name: 'Size',
    choices: [
      { label: 'Small', extraPrice: 0 },
      { label: 'Medium', extraPrice: 0.5 },
      { label: 'Large', extraPrice: 1 },
    ],
  },
  {
    name: 'Milk',
    choices: [
      { label: 'Regular', extraPrice: 0 },
      { label: 'Oat', extraPrice: 0.5 },
      { label: 'Condensed', extraPrice: 0.25 },
    ],
  },
  {
    name: 'Sugar',
    choices: [
      { label: 'Normal', extraPrice: 0 },
      { label: 'Less', extraPrice: 0 },
      { label: 'None', extraPrice: 0 },
    ],
  },
];

const breadOptions: OptionGroup[] = [
  {
    name: 'Serve',
    choices: [
      { label: 'As is', extraPrice: 0 },
      { label: 'Warmed', extraPrice: 0 },
      { label: 'Sliced', extraPrice: 0 },
    ],
  },
];

export const MENU: MenuItem[] = [
  { id: 'espresso', name: 'Espresso', category: 'coffee', price: 1.5, emoji: '☕', description: 'A short, strong shot of coffee.', options: [coffeeOptions[0], coffeeOptions[2]] },
  { id: 'americano', name: 'Americano', category: 'coffee', price: 2, emoji: '☕', description: 'Espresso topped up with hot water.', options: [coffeeOptions[0], coffeeOptions[2]] },
  { id: 'latte', name: 'Latte', category: 'coffee', price: 2.75, emoji: '🥛', description: 'Espresso with lots of steamed milk.', options: coffeeOptions },
  { id: 'cappuccino', name: 'Cappuccino', category: 'coffee', price: 2.75, emoji: '☕', description: 'Espresso, steamed milk and thick foam.', options: coffeeOptions },
  { id: 'iced-latte', name: 'Iced Latte', category: 'coffee', price: 3, emoji: '🧊', description: 'A cold latte over ice.', options: coffeeOptions },
  { id: 'mocha', name: 'Mocha', category: 'coffee', price: 3.25, emoji: '🍫', description: 'Latte with chocolate.', options: coffeeOptions },

  { id: 'croissant', name: 'Butter Croissant', category: 'bread', price: 1.75, emoji: '🥐', description: 'Flaky, buttery and baked this morning.', options: breadOptions },
  { id: 'baguette', name: 'Baguette', category: 'bread', price: 2, emoji: '🥖', description: 'Classic crusty French bread.', options: breadOptions },
  { id: 'sourdough', name: 'Sourdough Loaf', category: 'bread', price: 4.5, emoji: '🍞', description: 'Slow-rising loaf with a tangy taste.', options: breadOptions },
  { id: 'pain-choc', name: 'Pain au Chocolat', category: 'bread', price: 2.25, emoji: '🍫', description: 'Croissant dough with dark chocolate inside.', options: breadOptions },
  { id: 'banana-bread', name: 'Banana Bread', category: 'bread', price: 2.5, emoji: '🍌', description: 'A soft, sweet slice.', options: breadOptions },
  { id: 'bagel', name: 'Sesame Bagel', category: 'bread', price: 1.75, emoji: '🥯', description: 'Chewy bagel with sesame seeds.', options: breadOptions },
];

export function findItem(id: string): MenuItem | undefined {
  return MENU.find((item) => item.id === id);
}

export function formatPrice(amount: number): string {
  return `$${amount.toFixed(2)}`;
}
