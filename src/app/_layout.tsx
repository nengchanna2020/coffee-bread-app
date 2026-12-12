// The app's frame: the cart is shared by every screen, and screens stack on top of each other.

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { CartButton } from '@/components/CartButton';
import { CartProvider } from '@/state/cart';
import { colors } from '@/theme';

export default function RootLayout() {
  return (
    <CartProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.text,
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colors.background },
          headerRight: () => <CartButton />,
        }}>
        <Stack.Screen name="index" options={{ title: 'Coffee & Bread' }} />
        <Stack.Screen name="item/[id]" options={{ title: '' }} />
        <Stack.Screen name="cart" options={{ title: 'Your cart', headerRight: () => null }} />
        <Stack.Screen name="checkout" options={{ title: 'Checkout', headerRight: () => null }} />
        <Stack.Screen
          name="confirmation"
          options={{ title: 'Order placed', headerBackVisible: false, headerRight: () => null, gestureEnabled: false }}
        />
      </Stack>
    </CartProvider>
  );
}
