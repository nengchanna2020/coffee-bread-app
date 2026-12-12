# Coffee & Bread ☕🥐

A phone app for ordering coffee and bread for pickup. Built with [Expo](https://expo.dev) (React Native), so one codebase runs on iPhone and Android.

This first version runs fully on the phone: the menu is a local file, orders get a made-up number, and customers pay at the counter.

## Run it on your phone

1. Install [Node.js](https://nodejs.org) (the LTS version) on your computer.
2. Install **Expo Go** on your phone from the App Store or Google Play.
3. Download this project and open a terminal in its folder:
   ```bash
   npm install
   npx expo start
   ```
4. Scan the QR code: with the Camera app on iPhone, or from inside Expo Go on Android. Your phone and computer must be on the same Wi-Fi.

Edit a file and save it: the app on your phone updates by itself.

## Where things are

| File | What it does |
| --- | --- |
| `src/data/menu.ts` | The menu: items, prices, options. Change this to change what's sold. |
| `src/theme.ts` | Shop colors. |
| `src/state/cart.tsx` | The cart and placing an order. |
| `src/app/index.tsx` | Menu screen |
| `src/app/item/[id].tsx` | Item details screen (options, quantity, add to cart) |
| `src/app/cart.tsx` | Cart screen |
| `src/app/checkout.tsx` | Checkout screen (name, pickup time, note) |
| `src/app/confirmation.tsx` | Order confirmation screen |
| `src/app/_layout.tsx` | The frame around every screen (top bar, cart button) |

Every file in `src/app/` is a screen; that's how [Expo Router](https://docs.expo.dev/router/introduction/) works.

## Next steps

- Real food photos instead of emoji
- Keep the cart and past orders after the app is closed
- Send orders to the shop with an online database (Supabase or Firebase)
- In-app payments with Stripe
- Publish to the app stores with EAS
