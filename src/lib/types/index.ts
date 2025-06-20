// src/lib/types/index.ts

import type { Timestamp } from 'firebase/firestore';

// Main Transaction type
export interface Transaction {
  id?: string; // Firestore document ID, optional on create
  userId: string; // Firebase Auth UID of the user who owns this transaction
  date: Timestamp | Date; // Stored as Firestore Timestamp, can be Date for input
  description: string; // Detailed description of the transaction
  category: string; // User-defined or predefined category
  amount: number; // Positive for income, negative for expense
  type: 'income' | 'expense';
  createdAt?: Timestamp; // Firestore server timestamp, set on creation
  updatedAt?: Timestamp; // Firestore server timestamp, set on update
  // Potentially add:
  // paymentMethod?: string; // e.g., "Credit Card", "Cash", "Bank Transfer"
  // tags?: string[]; // For more granular organization
  // recurring?: boolean | string; // e.g., true, or "monthly", "yearly"
  // relatedTransactionId?: string; // For split transactions or transfers
}

// For chart data
export interface ChartDataItem {
  name: string; // Category name or month
  value: number; // Amount or count
  fill?: string; // Color for chart segments (optional, can be derived)
}

export interface MonthlyTrendData {
  month: string;
  income: number;
  expenses: number;
}

// User Profile (can be expanded)
export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL?: string | null;
  createdAt: Timestamp;
  // Application-specific settings
  currency?: string; // e.g., 'USD', 'EUR', 'INR'
  // Other preferences...
}

// Predefined categories (can be expanded or made user-configurable)
export const DEFAULT_EXPENSE_CATEGORIES = [
  "Groceries", "Utilities", "Rent/Mortgage", "Transportation", "Healthcare",
  "Entertainment", "Dining Out", "Shopping", "Education", "Travel", "Insurance",
  "Personal Care", "Gifts/Donations", "Home Maintenance", "Subscriptions", "Other"
];

export const DEFAULT_INCOME_CATEGORIES = [
  "Salary", "Freelance", "Investment", "Bonus", "Gift", "Rental Income",
  "Business Income", "Other"
];

// Budget Limits
export interface CategoryBudget {
  category: string;
  limit: number; // Monthly limit
}

export const DUMMY_BUDGET_LIMITS: CategoryBudget[] = [
  { category: "Groceries", limit: 20000 },
  { category: "Dining Out", limit: 10000 },
  { category: "Utilities", limit: 15000 },
  { category: "Transport", limit: 8000 },
  { category: "Entertainment", limit: 7500 },
  { category: "Shopping", limit: 12000 },
  { category: "Healthcare", limit: 5000 },
  { category: "Education", limit: 10000 },
  { category: "Other", limit: 5000 },
];
