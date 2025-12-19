import { create } from 'zustand';
import {
  Transaction,
  createTransaction as dbCreateTransaction,
  getTransactions,
  updateAccountBalance,
  getAccounts as dbGetAccounts,
} from '@/db/sqlite/database';
import { useAccountStore } from '@/store/useAccountStore';

type TransactionState = {
  transactions: Transaction[];
  loadTransactions: (limit?: number) => Promise<void>;
  addTransaction: (t: Transaction) => Promise<void>;
  totalExpense: () => number;
  totalIncome: () => number;
};

export const useTransactionStore = create<TransactionState>((set, get) => ({
  transactions: [],
  loadTransactions: async (limit = 50) => {
    const transactions = await getTransactions(limit);
    set({ transactions });
  },
  addTransaction: async (t: Transaction) => {
    // insert transaction into DB
    await dbCreateTransaction(t);

    // update account balance in DB
    const delta = t.type === 'income' ? t.amount : -t.amount;
    await updateAccountBalance(t.account_id, delta);

    // refresh accounts state from DB
    const accounts = await dbGetAccounts();
    useAccountStore.setState({ accounts });

    // update local transactions state
    set((s) => ({ transactions: [t, ...s.transactions] }));
  },
  totalExpense: () =>
    get().transactions.reduce((sum: number, t: Transaction) => (t.type === 'expense' ? sum + t.amount : sum), 0),
  totalIncome: () =>
    get().transactions.reduce((sum: number, t: Transaction) => (t.type === 'income' ? sum + t.amount : sum), 0),
}));
