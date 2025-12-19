import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import type { Transaction } from '@/db/sqlite/database';

export function TransactionItem({ item }: { item: Transaction }) {
  const date = new Date(item.date).toLocaleDateString();
  const amt = (item.type === 'income' ? '+' : '-') + `$${Math.abs(item.amount).toFixed(2)}`;
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <ThemedText type="defaultSemiBold">{item.category ?? 'General'}</ThemedText>
        <ThemedText>{date}</ThemedText>
      </View>
      <ThemedText style={item.type === 'expense' ? styles.expense : styles.income}>{amt}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#e6e6e6',
  },
  left: { gap: 4 },
  expense: { color: '#d64545' },
  income: { color: '#2ecc71' },
});
