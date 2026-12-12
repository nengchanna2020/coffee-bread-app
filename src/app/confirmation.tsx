// Screen 5: order confirmation.

import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { formatPrice } from '@/data/menu';
import { useCart } from '@/state/cart';
import { colors } from '@/theme';

export default function ConfirmationScreen() {
  const { lastOrder } = useCart();

  if (!lastOrder) {
    return (
      <View style={styles.center}>
        <Button title="Back to menu" onPress={() => router.replace('/')} />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 24, gap: 20 }}>
      <View style={styles.center}>
        <Text style={{ fontSize: 72 }}>✅</Text>
        <Text style={styles.title}>Thanks, {lastOrder.customerName}!</Text>
        <Text style={styles.subtitle}>Your order number is</Text>
        <Text style={styles.number}>#{lastOrder.number}</Text>
        <Text style={styles.subtitle}>Pickup: {lastOrder.pickupTime}</Text>
      </View>

      <View style={styles.card}>
        {lastOrder.lines.map((line) => (
          <View key={line.key} style={styles.row}>
            <Text style={styles.rowText}>
              {line.quantity} × {line.item.name}
            </Text>
            <Text style={styles.rowText}>{formatPrice(line.unitPrice * line.quantity)}</Text>
          </View>
        ))}
        <View style={[styles.row, styles.totalRow]}>
          <Text style={styles.totalText}>Total</Text>
          <Text style={styles.totalText}>{formatPrice(lastOrder.total)}</Text>
        </View>
        {lastOrder.note ? <Text style={styles.note}>Note: {lastOrder.note}</Text> : null}
      </View>

      <Button title="Back to menu" onPress={() => router.replace('/')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', justifyContent: 'center', gap: 6, flexGrow: 1 },
  title: { fontSize: 24, fontWeight: '800', color: colors.text, marginTop: 8 },
  subtitle: { fontSize: 16, color: colors.muted },
  number: { fontSize: 40, fontWeight: '800', color: colors.primary },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    gap: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  rowText: { fontSize: 16, color: colors.text },
  totalRow: { borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 10 },
  totalText: { fontSize: 17, fontWeight: '800', color: colors.text },
  note: { fontSize: 14, color: colors.muted },
});
