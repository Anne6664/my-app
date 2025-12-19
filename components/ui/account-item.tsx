import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import type { Account } from '@/db/sqlite/database';

export function AccountItem({ item }: { item: Account }) {
  return (
    <View style={styles.container}>
      <ThemedText type="defaultSemiBold">{item.name}</ThemedText>
      <ThemedText>{`$${item.balance.toFixed(2)}`}</ThemedText>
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
});
