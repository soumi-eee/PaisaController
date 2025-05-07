"use client";

// This is a placeholder for the full transactions management page.
// For now, it will re-use the recent transactions list and dashboard components.
// Future development would include filtering, sorting, pagination, and a dedicated "Add Transaction" form/modal.

import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import RecentTransactionsList from '@/components/transactions/recent-transactions-list';
import { Button } from '@/components/ui/button';
import { PlusCircle, ListFilter } from 'lucide-react';
import type { Transaction } from '@/lib/types';

// Dummy data for now - will be replaced with Firestore data and pagination
const dummyAllTransactions: Transaction[] = [
  { id: '1', userId: 'dummyUser', date: new Date(2024, 6, 15), category: 'Groceries', amount: -50.75, type: 'expense', description: 'Weekly shopping' },
  { id: '2', userId: 'dummyUser', date: new Date(2024, 6, 14), category: 'Salary', amount: 2500, type: 'income', description: 'July Salary' },
  { id: '3', userId: 'dummyUser', date: new Date(2024, 6, 13), category: 'Utilities', amount: -120.00, type: 'expense', description: 'Electricity Bill' },
  { id: '4', userId: 'dummyUser', date: new Date(2024, 6, 12), category: 'Freelance', amount: 300, type: 'income', description: 'Project X' },
  { id: '5', userId: 'dummyUser', date: new Date(2024, 6, 11), category: 'Entertainment', amount: -35.50, type: 'expense', description: 'Movie tickets' },
  { id: '6', userId: 'dummyUser', date: new Date(2024, 5, 20), category: 'Shopping', amount: -89.99, type: 'expense', description: 'New clothes' },
  { id: '7', userId: 'dummyUser', date: new Date(2024, 5, 15), category: 'Salary', amount: 2500, type: 'income', description: 'June Salary' },
  { id: '8', userId: 'dummyUser', date: new Date(2024, 5, 10), category: 'Rent', amount: -1200, type: 'expense', description: 'Monthly Rent' },
];

export default function TransactionsPage() {
  // Placeholder functions for CRUD operations
  const handleAddTransaction = () => {
    // This would open a modal or navigate to a form page
    alert('Add transaction functionality to be implemented.');
  };

  const handleEditTransaction = (transaction: Transaction) => {
    alert(`Edit transaction: ${transaction.description || transaction.category} - to be implemented.`);
  };

  const handleDeleteTransaction = (transactionId: string) => {
    alert(`Delete transaction: ${transactionId} - to be implemented.`);
  };


  return (
    <div className="grid auto-rows-max items-start gap-4 md:gap-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
            <h1 className="text-2xl font-semibold">All Transactions</h1>
            <p className="text-muted-foreground">View and manage all your financial entries.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <ListFilter className="mr-2 h-4 w-4" /> Filter
          </Button>
          <Button onClick={handleAddTransaction}>
            <PlusCircle className="mr-2 h-4 w-4" /> Add Transaction
          </Button>
        </div>
      </div>
      
      <Card>
        <CardHeader className="px-7 pt-7">
          <CardTitle>Transaction History</CardTitle>
          <CardDescription>A complete log of your income and expenses.</CardDescription>
        </CardHeader>
        <CardContent>
          <RecentTransactionsList 
            transactions={dummyAllTransactions}
            onEdit={handleEditTransaction}
            onDelete={handleDeleteTransaction}
          />
        </CardContent>
      </Card>
       {/* Placeholder for pagination */}
      <div className="flex justify-center mt-4">
        <Button variant="outline" disabled>Previous</Button>
        <span className="px-4 py-2 text-sm text-muted-foreground">Page 1 of 1</span>
        <Button variant="outline" disabled>Next</Button>
      </div>
    </div>
  );
}
