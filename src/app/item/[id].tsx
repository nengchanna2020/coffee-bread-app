// Screen 2: one item, where the customer picks options and adds it to the cart.

import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { findItem, formatPrice } from '@/data/menu';
import { priceWithChoices, useCart } from '@/state/cart';
import { colors } from '@/theme';

export default function ItemScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = findItem(id);
  const { addToCart } = useCart();

  // Start with the first choice of every option group picked.
  const [choices, setChoices] = useState<Record<string, string>>(() =>
    Object.fromEntries((item?.options ?? []).map((g) => [g.name, g.choices[0].label]))
  );
  const [quantity, setQuantity] = useState(1);

  if (!item) {
    return <Text style={{ padding: 24 }}>Sorry, this item was not found.</Text>;
  }

  const total = priceWithChoices(item, choices) * quantity;

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
      <ScrollView contentContainerStyle={{ padding: 20, gap: 20 }}>
        <View style={styles.hero}>
          <Text style={{ fontSize: 96 }}>{item.emoji}</Text>
        </View>
        <View>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.description}>{item.description}</Text>
        </View>

        {item.options.map((group) => (
          <View key={group.name} style={{ gap: 8 }}>
            <Text style={styles.groupName}>{group.name}</Text>
            <View style={styles.chips}>
              {group.choices.map((choice) => {
                const selected = choices[group.name] === choice.label;
                return (
                  <Pressable
                    key={choice.label}
                    onPress={() => setChoices({ ...choices, [group.name]: choice.label })}
                    style={[styles.chip, selected && styles.chipSelected]}>
                    <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
                      {choice.label}
                      {choice.extraPrice > 0 ? ` +${formatPrice(choice.extraPrice)}` : ''}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        ))}

        <View style={styles.quantityRow}>
          <Text style={styles.groupName}>Quantity</Text>
          <View style={styles.stepper}>
            <Pressable onPress={() => setQuantity(Math.max(1, quantity - 1))} style={styles.stepButton}>
              <Text style={styles.stepText}>−</Text>
            </Pressable>
            <Text style={styles.quantity}>{quantity}</Text>
            <Pressable onPress={() => setQuantity(quantity + 1)} style={styles.stepButton}>
              <Text style={styles.stepText}>+</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title={`Add to cart · ${formatPrice(total)}`}
          onPress={() => {
            addToCart(item, choices, quantity);
            router.back();
          }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: colors.card,
    borderRadius: 24,
    alignItems: 'center',
    paddingVertical: 24,
    borderWidth: 1,
    borderColor: colors.border,
  },
  name: { fontSize: 26, fontWeight: '800', color: colors.text },
  description: { fontSize: 16, color: colors.muted, marginTop: 6 },
  groupName: { fontSize: 16, fontWeight: '700', color: colors.text },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  chipSelected: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { color: colors.text, fontSize: 15 },
  chipTextSelected: { color: colors.primaryText, fontWeight: '600' },
  quantityRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  stepButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.card,
  },
  stepText: { fontSize: 22, color: colors.text },
  quantity: { fontSize: 18, fontWeight: '700', minWidth: 24, textAlign: 'center' },
  footer: { padding: 16 },
});
