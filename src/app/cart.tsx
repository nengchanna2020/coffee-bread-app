// Screen 3: the cart.

import { router } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { formatPrice } from '@/data/menu';
import { useCart } from '@/state/cart';
import { colors } from '@/theme';

export default function CartScreen() {
  const { lines, total, changeQuantity } = useCart();

  if (lines.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={{ fontSize: 64 }}>🛒</Text>
        <Text style={styles.emptyText}>Your cart is empty.</Text>
        <Button title="Browse the menu" onPress={() => router.back()} />
      </View>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
      <FlatList
        data={lines}
        keyExtractor={(line) => line.key}
        contentContainerStyle={{ padding: 16, gap: 12 }}
        renderItem={({ item: line }) => (
          <View style={styles.line}>
            <Text style={{ fontSize: 32 }}>{line.item.emoji}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{line.item.name}</Text>
              <Text style={styles.choices}>{Object.values(line.choices).join(' · ')}</Text>
              <Text style={styles.price}>{formatPrice(line.unitPrice * line.quantity)}</Text>
            </View>
            <View style={styles.stepper}>
              <Pressable onPress={() => changeQuantity(line.key, -1)} style={styles.stepButton}>
                <Text style={styles.stepText}>−</Text>
              </Pressable>
              <Text style={styles.quantity}>{line.quantity}</Text>
              <Pressable onPress={() => changeQuantity(line.key, 1)} style={styles.stepButton}>
                <Text style={styles.stepText}>+</Text>
              </Pressable>
            </View>
          </View>
        )}
      />
      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>{formatPrice(total)}</Text>
        </View>
        <Button title="Go to checkout" onPress={() => router.push('/checkout')} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16, padding: 32 },
  emptyText: { fontSize: 18, color: colors.muted },
  line: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.card,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  name: { fontSize: 16, fontWeight: '700', color: colors.text },
  choices: { fontSize: 13, color: colors.muted, marginTop: 2 },
  price: { fontSize: 15, fontWeight: '600', color: colors.primary, marginTop: 4 },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  stepButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepText: { fontSize: 18, color: colors.text },
  quantity: { fontSize: 16, fontWeight: '700', minWidth: 18, textAlign: 'center' },
  footer: { padding: 16, gap: 12, borderTopWidth: 1, borderTopColor: colors.border },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between' },
  totalLabel: { fontSize: 18, color: colors.text },
  totalValue: { fontSize: 20, fontWeight: '800', color: colors.text },
});
