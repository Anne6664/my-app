import React, { useState } from 'react';
import { View, StyleSheet, TextInput, Button, Alert } from 'react-native';
import { v4 as uuidv4 } from 'uuid';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { createAccount } from '@/db/sqlite/database';
import { useAccountStore } from '@/store/useAccountStore';
import { useRouter } from 'expo-router';

export default function AddAccountModal() {
  const [name, setName] = useState('');
  const [balance, setBalance] = useState('0');
  const addAccount = useAccountStore((s) => s.addAccount);
  const router = useRouter();

  async function onSubmit() {
    if (!name.trim()) {
      Alert.alert('Validation', 'Name is required');
      return;
    }

    const a = {
      id: uuidv4(),
      name: name.trim(),
      balance: Number(balance) || 0,
      icon: null,
      created_at: Date.now(),
    };

    await createAccount(a);
    await addAccount(a);

    router.back();
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Add Account</ThemedText>
      <View style={styles.field}>
        <ThemedText>Name</ThemedText>
        <TextInput value={name} onChangeText={setName} style={styles.input} placeholder="Savings" />
      </View>
      <View style={styles.field}>
        <ThemedText>Initial Balance</ThemedText>
        <TextInput
          value={balance}
          onChangeText={setBalance}
          style={styles.input}
          keyboardType="numeric"
        />
      </View>
      <View style={{ marginTop: 12 }}>
        <Button title="Create" onPress={onSubmit} />
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 12, gap: 8 },
  field: { gap: 6 },
  input: { borderWidth: 1, padding: 8, borderRadius: 6, borderColor: '#ccc' },
});
