import React from 'react';
import { StyleSheet, FlatList, View, Button } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { useAccountStore } from '@/store/useAccountStore';
import { AccountItem } from '@/components/ui/account-item';
import { ExpandableFAB } from '@/components/ui/expandable-fab';

export default function WalletScreen() {
  const accounts = useAccountStore((s) => s.accounts);
  const router = require('expo-router').useRouter();

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Wallet</ThemedText>
      <FlatList
        data={accounts}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <AccountItem item={item} />
        )}
        ListEmptyComponent={<ThemedText>No accounts yet</ThemedText>}
      />
      <View style={{ marginTop: 12 }}>
        <Button title="Add Account" onPress={() => router.push('/(modals)/add-account')} />
      </View>

      <ExpandableFAB
        onAddAccount={() => router.push('/(modals)/add-account' as any)}
        onAddTransaction={() => router.push('/(modals)/add-transaction' as any)}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 12 },
  item: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 },
});
