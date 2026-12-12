// Screen 1: the menu.

import { Link } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { Category, formatPrice, MENU } from '@/data/menu';
import { colors } from '@/theme';

const TABS: { key: Category; label: string }[] = [
  { key: 'coffee', label: '☕ Coffee' },
  { key: 'bread', label: '🥐 Bread' },
];

export default function MenuScreen() {
  const [category, setCategory] = useState<Category>('coffee');
  const items = MENU.filter((item) => item.category === category);

  return (
    <View style={styles.screen}>
      <View style={styles.tabs}>
        {TABS.map((tab) => {
          const active = tab.key === category;
          return (
            <Pressable
              key={tab.key}
              onPress={() => setCategory(tab.key)}
              style={[styles.tab, active && styles.tabActive]}>
              <Text style={[styles.tabText, active && styles.tabTextActive]}>{tab.label}</Text>
            </Pressable>
          );
        })}
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16, gap: 12 }}
        renderItem={({ item }) => (
          <Link href={{ pathname: '/item/[id]', params: { id: item.id } }} asChild>
            <Pressable style={styles.card}>
              <Text style={styles.emoji}>{item.emoji}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.description} numberOfLines={1}>
                  {item.description}
                </Text>
              </View>
              <Text style={styles.price}>{formatPrice(item.price)}</Text>
            </Pressable>
          </Link>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  tabs: { flexDirection: 'row', gap: 8, paddingHorizontal: 16, paddingTop: 8 },
  tab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  tabActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  tabText: { fontSize: 16, color: colors.text, fontWeight: '600' },
  tabTextActive: { color: colors.primaryText },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: colors.card,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  emoji: { fontSize: 36 },
  name: { fontSize: 17, fontWeight: '700', color: colors.text },
  description: { fontSize: 14, color: colors.muted, marginTop: 2 },
  price: { fontSize: 16, fontWeight: '700', color: colors.primary },
});
