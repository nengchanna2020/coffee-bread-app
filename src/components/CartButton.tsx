// The cart icon in the top bar, with a badge showing how many items are in the cart.

import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useCart } from '@/state/cart';
import { colors } from '@/theme';

export function CartButton() {
  const { itemCount } = useCart();
  return (
    <Pressable onPress={() => router.push('/cart')} hitSlop={10} accessibilityLabel="Open cart">
      <Text style={styles.icon}>🛒</Text>
      {itemCount > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{itemCount}</Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  icon: { fontSize: 24 },
  badge: {
    position: 'absolute',
    top: -4,
    right: -10,
    backgroundColor: colors.primary,
    borderRadius: 10,
    minWidth: 20,
    paddingHorizontal: 5,
    alignItems: 'center',
  },
  badgeText: { color: colors.primaryText, fontSize: 12, fontWeight: '700' },
});
