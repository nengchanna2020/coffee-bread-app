// The cart: what the customer has chosen so far.
// Any screen can read or change it with `useCart()`.

import { createContext, ReactNode, useContext, useState } from 'react';

import { MenuItem } from '@/data/menu';

export type CartLine = {
  key: string; // item id + chosen options, so "Latte, Large" and "Latte, Small" are separate lines
  item: MenuItem;
  choices: Record<string, string>; // e.g. { Size: 'Large', Milk: 'Oat' }
  unitPrice: number;
  quantity: number;
};

export type Order = {
  number: string;
  lines: CartLine[];
  total: number;
  customerName: string;
  pickupTime: string;
  note: string;
  placedAt: Date;
};

type CartContextValue = {
  lines: CartLine[];
  itemCount: number;
  total: number;
  addToCart: (item: MenuItem, choices: Record<string, string>, quantity: number) => void;
  changeQuantity: (key: string, change: number) => void;
  placeOrder: (details: { customerName: string; pickupTime: string; note: string }) => Order;
  lastOrder: Order | null;
};

const CartContext = createContext<CartContextValue | null>(null);

export function priceWithChoices(item: MenuItem, choices: Record<string, string>): number {
  let price = item.price;
  for (const group of item.options) {
    const picked = group.choices.find((c) => c.label === choices[group.name]);
    if (picked) price += picked.extraPrice;
  }
  return price;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [lastOrder, setLastOrder] = useState<Order | null>(null);

  const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);
  const total = lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);

  function addToCart(item: MenuItem, choices: Record<string, string>, quantity: number) {
    const key = item.id + JSON.stringify(choices);
    setLines((current) => {
      const existing = current.find((line) => line.key === key);
      if (existing) {
        return current.map((line) =>
          line.key === key ? { ...line, quantity: line.quantity + quantity } : line
        );
      }
      return [...current, { key, item, choices, unitPrice: priceWithChoices(item, choices), quantity }];
    });
  }

  function changeQuantity(key: string, change: number) {
    setLines((current) =>
      current
        .map((line) => (line.key === key ? { ...line, quantity: line.quantity + change } : line))
        .filter((line) => line.quantity > 0)
    );
  }

  function placeOrder(details: { customerName: string; pickupTime: string; note: string }): Order {
    // No server yet: we make up an order number and keep the order on the phone.
    const order: Order = {
      number: String(Math.floor(1000 + Math.random() * 9000)),
      lines,
      total,
      placedAt: new Date(),
      ...details,
    };
    setLastOrder(order);
    setLines([]);
    return order;
  }

  return (
    <CartContext.Provider
      value={{ lines, itemCount, total, addToCart, changeQuantity, placeOrder, lastOrder }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const value = useContext(CartContext);
  if (!value) throw new Error('useCart must be used inside <CartProvider>');
  return value;
}
