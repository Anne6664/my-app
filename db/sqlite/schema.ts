export const CREATE_TABLE_ACCOUNTS = `
CREATE TABLE IF NOT EXISTS accounts (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  balance REAL NOT NULL DEFAULT 0,
  icon TEXT,
  created_at INTEGER NOT NULL
);
`;

export const CREATE_TABLE_TRANSACTIONS = `
CREATE TABLE IF NOT EXISTS transactions (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL, -- 'income' | 'expense'
  amount REAL NOT NULL,
  category TEXT,
  account_id TEXT NOT NULL,
  date INTEGER NOT NULL,
  description TEXT,
  created_at INTEGER NOT NULL,
  FOREIGN KEY (account_id) REFERENCES accounts(id)
);
`;
