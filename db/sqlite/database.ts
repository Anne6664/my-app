import * as SQLite from 'expo-sqlite';
import { CREATE_TABLE_ACCOUNTS, CREATE_TABLE_TRANSACTIONS } from './schema';
import type { SQLiteDatabase } from 'expo-sqlite';

const DB_NAME = 'app.db';

function getDB(): SQLiteDatabase {
  // openDatabaseSync is available in expo-sqlite typings
  return SQLite.openDatabaseSync(DB_NAME);
}

export async function initializeDatabase(): Promise<void> {
  const db = getDB();
  // execAsync runs SQL and returns a promise
  await db.execAsync(CREATE_TABLE_ACCOUNTS);
  await db.execAsync(CREATE_TABLE_TRANSACTIONS);
}

// Generic helpers using the modern expo-sqlite async API
export async function runAsync(sql: string, params?: any[]): Promise<void> {
  const db = getDB();
  await db.runAsync(sql, params ?? [] as any);
}

export async function getAllAsync<T = any>(sql: string, params?: any[]): Promise<T[]> {
  const db = getDB();
  return db.getAllAsync<T>(sql, params ?? [] as any);
}

export async function getFirstAsync<T = any>(sql: string, params?: any[]): Promise<T | null> {
  const db = getDB();
  return db.getFirstAsync<T>(sql, params ?? [] as any);
}

// Accounts CRUD
export type Account = {
  id: string;
  name: string;
  balance: number;
  icon?: string | null;
  created_at: number;
};

export async function createAccount(a: Account) {
  const sql = `INSERT INTO accounts (id, name, balance, icon, created_at) VALUES (?, ?, ?, ?, ?);`;
  await runAsync(sql, [a.id, a.name, a.balance, a.icon ?? null, a.created_at]);
}

export async function getAccounts(): Promise<Account[]> {
  return getAllAsync<Account>('SELECT * FROM accounts ORDER BY created_at DESC;');
}

export async function getAccountById(id: string): Promise<Account | null> {
  return getFirstAsync<Account>('SELECT * FROM accounts WHERE id = ? LIMIT 1;', [id]);
}

export async function updateAccountBalance(accountId: string, delta: number): Promise<void> {
  // use runAsync to update the balance atomically
  await runAsync('UPDATE accounts SET balance = balance + ? WHERE id = ?;', [delta, accountId]);
}

// Transactions CRUD
export type Transaction = {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category?: string | null;
  account_id: string;
  date: number;
  description?: string | null;
  created_at: number;
};

export async function createTransaction(t: Transaction) {
  const sql = `INSERT INTO transactions (id, type, amount, category, account_id, date, description, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?);`;
  await runAsync(sql, [t.id, t.type, t.amount, t.category ?? null, t.account_id, t.date, t.description ?? null, t.created_at]);
}

export async function getTransactions(limit = 50): Promise<Transaction[]> {
  return getAllAsync<Transaction>('SELECT * FROM transactions ORDER BY date DESC LIMIT ?;', [limit]);
}
