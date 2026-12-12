// Screen 4: checkout. The customer gives a name and a pickup time.
// Payment is "pay at pickup" for now; in-app payments come later.

import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { formatPrice } from '@/data/menu';
import { useCart } from '@/state/cart';
import { colors } from '@/theme';

const PICKUP_TIMES = ['As soon as possible', 'In 15 minutes', 'In 30 minutes', 'In 1 hour'];

export default function CheckoutScreen() {
  const { lines, total, placeOrder } = useCart();
  const [name, setName] = useState('');
  const [pickupTime, setPickupTime] = useState(PICKUP_TIMES[0]);
  const [note, setNote] = useState('');

  const canOrder = name.trim().length > 0 && lines.length > 0;

  function handlePlaceOrder() {
    placeOrder({ customerName: name.trim(), pickupTime, note: note.trim() });
    // Replace the whole stack so "back" can't return to an empty checkout.
    router.dismissAll();
    router.replace('/confirmation');
  }

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={{ padding: 20, gap: 20 }} keyboardShouldPersistTaps="handled">
          <View style={{ gap: 8 }}>
            <Text style={styles.label}>Your name</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="So we can call you when it's ready"
              placeholderTextColor={colors.muted}
              style={styles.input}
            />
          </View>

          <View style={{ gap: 8 }}>
            <Text style={styles.label}>Pickup time</Text>
            {PICKUP_TIMES.map((time) => {
              const selected = time === pickupTime;
              return (
                <Pressable
                  key={time}
                  onPress={() => setPickupTime(time)}
                  style={[styles.option, selected && styles.optionSelected]}>
                  <Text style={[styles.optionText, selected && { color: colors.primaryText }]}>{time}</Text>
                </Pressable>
              );
            })}
          </View>

          <View style={{ gap: 8 }}>
            <Text style={styles.label}>Note for the shop (optional)</Text>
            <TextInput
              value={note}
              onChangeText={setNote}
              placeholder="e.g. extra hot, no lid"
              placeholderTextColor={colors.muted}
              style={[styles.input, { minHeight: 80 }]}
              multiline
            />
          </View>

          <View style={styles.summary}>
            <Text style={styles.label}>Payment</Text>
            <Text style={{ color: colors.muted }}>Pay at the counter when you pick up.</Text>
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{formatPrice(total)}</Text>
          </View>
          <Button title="Place order" onPress={handlePlaceOrder} disabled={!canOrder} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 16, fontWeight: '700', color: colors.text },
  input: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    color: colors.text,
  },
  option: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  optionSelected: { backgroundColor: colors.primary, borderColor: colors.primary },
  optionText: { fontSize: 16, color: colors.text },
  summary: { gap: 4 },
  footer: { padding: 16, gap: 12, borderTopWidth: 1, borderTopColor: colors.border },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between' },
  totalLabel: { fontSize: 18, color: colors.text },
  totalValue: { fontSize: 20, fontWeight: '800', color: colors.text },
});
