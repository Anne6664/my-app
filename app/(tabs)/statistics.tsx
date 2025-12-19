import React from 'react';
import { StyleSheet } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { useTransactionStore } from '@/store/useTransactionStore';

export default function StatisticsScreen() {
  const totalExpense = useTransactionStore((s) => s.totalExpense());
  const totalIncome = useTransactionStore((s) => s.totalIncome());

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Statistics</ThemedText>
      <ThemedText type="subtitle">Totals</ThemedText>
      <ThemedText>{`Income: ${totalIncome.toFixed(2)}`}</ThemedText>
      <ThemedText>{`Expense: ${totalExpense.toFixed(2)}`}</ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
    gap: 8,
  },
});
