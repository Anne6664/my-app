import React from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';

export type BalanceCardProps = {
  total: number;
  income?: number;
  expense?: number;
  onPress?: () => void;
};

export function BalanceCard({ total, income = 0, expense = 0, onPress }: BalanceCardProps) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9}>
      <ThemedView style={styles.card}>
        <ThemedText type="title">{`$${total.toFixed(2)}`}</ThemedText>
        <View style={styles.row}>
          <ThemedText>{`Income: $${income.toFixed(2)}`}</ThemedText>
          <ThemedText>{`Expense: $${expense.toFixed(2)}`}</ThemedText>
        </View>
      </ThemedView>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 12,
    borderRadius: 8,
    backgroundColor: 'rgba(10,126,164,0.06)',
    marginVertical: 8,
    gap: 6,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
