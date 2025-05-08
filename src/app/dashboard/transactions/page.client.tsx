"use client";

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import RecentTransactionsList from '@/components/transactions/recent-transactions-list';
import { Button } from '@/components/ui/button';
import { PlusCircle, ListFilter } from 'lucide-react';
import type { Transaction } from '@/lib/types';
import AddTransactionSheet from '@/components/transactions/add-transaction-sheet';
import { useToast } from '@/hooks/use-toast';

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

export default function TransactionsPageClient() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const { toast } = useToast();

  // Dummy transactions for now
  const [transactions, setTransactions] = useState<Transaction[]>(dummyAllTransactions);


  const handleAddTransaction = () => {
    setIsSheetOpen(true);
  };

  const handleEditTransaction = (transaction: Transaction) => {
    // Placeholder for edit functionality
    // In a real app, you might open a similar sheet pre-filled with transaction data
    toast({ title: `Editing: ${transaction.description || transaction.category}`, description: "Edit functionality coming soon."});
    console.log("Edit transaction:", transaction);
  };

  const handleDeleteTransaction = (transactionId: string) => {
    // Placeholder for delete functionality
    // In a real app, confirm deletion and then remove from Firestore & local state
    if (confirm("Are you sure you want to delete this transaction?")) {
      setTransactions(prev => prev.filter(t => t.id !== transactionId));
      toast({ title: "Transaction Deleted", description: "The transaction has been removed."});
      console.log("Delete transaction ID:", transactionId);
    }
  };


  return (
    <div className="grid auto-rows-max items-start gap-4 md:gap-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
            <h1 className="text-2xl font-semibold">All Transactions</h1>
            <p className="text-muted-foreground">View and manage all your financial entries.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" disabled> {/* Filter button still disabled for now */}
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
            transactions={transactions} // Use state variable
            onEdit={handleEditTransaction}
            onDelete={handleDeleteTransaction}
          />
        </CardContent>
      </Card>
      
      <AddTransactionSheet
        isOpen={isSheetOpen}
        onOpenChange={setIsSheetOpen}
        onTransactionAdded={(newTransactionData) => {
          // This is a client-side only update for the dummy data.
          // In a real app, this would likely involve refetching from Firestore 
          // or using Firestore's real-time updates.
          const newCompleteTransaction: Transaction = {
            id: String(Date.now()), // Simple ID for dummy data
            userId: 'dummyUser', // Placeholder userId
            date: newTransactionData.date,
            description: newTransactionData.description,
            category: newTransactionData.category,
            amount: newTransactionData.amount,
            type: newTransactionData.type,
            createdAt: new Date(), // Placeholder
            updatedAt: new Date(), // Placeholder
          };
          setTransactions(prev => [newCompleteTransaction, ...prev]);
          toast({ title: "Transaction added successfully!"});
          setIsSheetOpen(false); // Close sheet after adding
        }}
      />

       {/* Placeholder for pagination */}
      <div className="flex justify-center mt-4">
        <Button variant="outline" disabled>Previous</Button>
        <span className="px-4 py-2 text-sm text-muted-foreground">Page 1 of {Math.ceil(transactions.length / 10)}</span>
        <Button variant="outline" disabled>Next</Button>
      </div>
    </div>
  );
}
