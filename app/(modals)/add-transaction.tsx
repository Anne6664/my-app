import React, { useState } from 'react';
import { View, StyleSheet, TextInput, Button, Alert, Platform } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { v4 as uuidv4 } from 'uuid';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { useTransactionStore } from '@/store/useTransactionStore';
import { useAccountStore } from '@/store/useAccountStore';
import { useRouter } from 'expo-router';

export default function AddTransactionModal() {
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [category, setCategory] = useState('General');
  const [accountId, setAccountId] = useState<string>('');
  const addTransaction = useTransactionStore((s) => s.addTransaction);
  const accounts = useAccountStore((s) => s.accounts);
  const router = useRouter();

  async function onSubmit() {
    if (!accountId) {
      Alert.alert('Validation', 'Please choose an account');
      return;
    }
    const val = Number(amount);
    if (isNaN(val) || val <= 0) {
      Alert.alert('Validation', 'Amount must be a positive number');
      return;
    }

    const t = {
      id: uuidv4(),
      type,
      amount: val,
      category,
      account_id: accountId,
      date: Date.now(),
      description: null,
      created_at: Date.now(),
    };

    // delegate creation and balance update to the store (which will update DB and account state)
    await addTransaction(t);

    router.back();
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Add Transaction</ThemedText>
      <View style={styles.field}>
        <ThemedText>Type</ThemedText>
        {Platform.OS === 'web' ? (
          <select value={type} onChange={(e) => setType(e.target.value as any)}>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        ) : (
          <Picker selectedValue={type} onValueChange={(v: string) => setType(v as 'income' | 'expense')}>
            <Picker.Item label="Expense" value="expense" />
            <Picker.Item label="Income" value="income" />
          </Picker>
        )}
      </View>

      <View style={styles.field}>
        <ThemedText>Account</ThemedText>
        {Platform.OS === 'web' ? (
          <select value={accountId ?? ''} onChange={(e) => setAccountId(e.target.value)}>
            <option value="">— select —</option>
            {accounts.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name}
              </option>
            ))}
          </select>
        ) : (
          <Picker selectedValue={accountId} onValueChange={(v: string) => setAccountId(v)}>
            <Picker.Item label="— select —" value="" />
            {accounts.map((a) => (
              <Picker.Item key={a.id} label={a.name} value={a.id} />
            ))}
          </Picker>
        )}
      </View>

      <View style={styles.field}>
        <ThemedText>Amount</ThemedText>
        <TextInput value={amount} onChangeText={setAmount} style={styles.input} keyboardType="numeric" />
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
