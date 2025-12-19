import { create } from 'zustand';
import { Account, createAccount as dbCreateAccount, getAccounts } from '@/db/sqlite/database';

type AccountState = {
  accounts: Account[];
  loadAccounts: () => Promise<void>;
  addAccount: (a: Account) => Promise<void>;
  totalBalance: () => number;
};

export const useAccountStore = create<AccountState>((set, get) => ({
  accounts: [],
  loadAccounts: async () => {
    const accounts = await getAccounts();
    set({ accounts });
  },
  addAccount: async (a: Account) => {
    await dbCreateAccount(a);
    set((s) => ({ accounts: [a, ...s.accounts] }));
  },
  totalBalance: () => get().accounts.reduce((sum: number, a: Account) => sum + a.balance, 0),
}));
