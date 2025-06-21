
"use client";

import { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import RecentTransactionsList from '@/components/transactions/recent-transactions-list';
import { Button } from '@/components/ui/button';
import { PlusCircle, ListFilter, CalendarIcon } from 'lucide-react';
import type { Transaction } from '@/lib/types';
import { DEFAULT_EXPENSE_CATEGORIES, DEFAULT_INCOME_CATEGORIES } from '@/lib/types';
import AddTransactionSheet from '@/components/transactions/add-transaction-sheet';
import { useToast } from '@/hooks/use-toast';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { format } from 'date-fns';
import type { DateRange } from 'react-day-picker';
import { cn } from '@/lib/utils';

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
  const [transactions, setTransactions] = useState<Transaction[]>(
    dummyAllTransactions.sort((a,b) => (b.date as Date).getTime() - (a.date as Date).getTime())
  );

  // Filter states
  const [isFilterPopoverOpen, setIsFilterPopoverOpen] = useState(false);
  const [filterType, setFilterType] = useState<'all' | 'income' | 'expense'>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterDateRange, setFilterDateRange] = useState<DateRange | undefined>(undefined);
  
  // Temporary states for popover before applying
  const [tempFilterType, setTempFilterType] = useState<'all' | 'income' | 'expense'>('all');
  const [tempFilterCategory, setTempFilterCategory] = useState<string>('all');
  const [tempFilterDateRange, setTempFilterDateRange] = useState<DateRange | undefined>(undefined);


  const uniqueCategories = useMemo(() => {
    const allCategories = new Set<string>();
    transactions.forEach(t => allCategories.add(t.category));
    DEFAULT_EXPENSE_CATEGORIES.forEach(cat => allCategories.add(cat));
    DEFAULT_INCOME_CATEGORIES.forEach(cat => allCategories.add(cat));
    return ['all', ...Array.from(allCategories).sort()];
  }, [transactions]);
  
  const resetTempFilters = () => {
    setTempFilterType(filterType);
    setTempFilterCategory(filterCategory);
    setTempFilterDateRange(filterDateRange);
  };
  
  const handleFilterPopoverOpenChange = (open: boolean) => {
    setIsFilterPopoverOpen(open);
    if (open) {
      resetTempFilters();
    }
  };

  const handleApplyFilters = () => {
    setFilterType(tempFilterType);
    setFilterCategory(tempFilterCategory);
    setFilterDateRange(tempFilterDateRange);
    setIsFilterPopoverOpen(false);
  };

  const handleClearFilters = () => {
    // Clear temp states
    setTempFilterType('all');
    setTempFilterCategory('all');
    setTempFilterDateRange(undefined);
    
    // Clear applied filters
    setFilterType('all');
    setFilterCategory('all');
    setFilterDateRange(undefined);
    setIsFilterPopoverOpen(false);
  };

  const filteredTransactions = useMemo(() => {
    return transactions.filter(transaction => {
      const typeMatch = filterType === 'all' || transaction.type === filterType;
      const categoryMatch = filterCategory === 'all' || transaction.category === filterCategory;
      
      let dateMatch = true;
      if (filterDateRange?.from) {
          const transactionDate = transaction.date instanceof Date ? transaction.date : transaction.date.toDate();
          const startDate = new Date(filterDateRange.from.setHours(0, 0, 0, 0));
          const endDate = filterDateRange.to ? new Date(filterDateRange.to.setHours(23, 59, 59, 999)) : new Date(filterDateRange.from.setHours(23, 59, 59, 999));
          dateMatch = transactionDate >= startDate && transactionDate <= endDate;
      }
      
      return typeMatch && categoryMatch && dateMatch;
    });
  }, [transactions, filterType, filterCategory, filterDateRange]);


  const handleAddTransactionClick = () => {
    setIsSheetOpen(true);
  };

  const handleEditTransaction = (transaction: Transaction) => {
    toast({ title: `Editing: ${transaction.description || transaction.category}`, description: "Edit functionality coming soon."});
  };

  const handleDeleteTransaction = (transactionId: string) => {
    if (confirm("Are you sure you want to delete this transaction?")) {
      setTransactions(prev => prev.filter(t => t.id !== transactionId));
      toast({ title: "Transaction Deleted", description: "The transaction has been removed."});
    }
  };

  const activeFilterCount = [
    filterType !== 'all',
    filterCategory !== 'all',
    !!(filterDateRange?.from),
  ].filter(Boolean).length;

  return (
    <div className="grid auto-rows-max items-start gap-4 md:gap-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
            <h1 className="text-2xl font-semibold">All Transactions</h1>
            <p className="text-muted-foreground">View and manage all your financial entries.</p>
        </div>
        <div className="flex gap-2">
          <Popover open={isFilterPopoverOpen} onOpenChange={handleFilterPopoverOpenChange}>
            <PopoverTrigger asChild>
              <Button variant="outline">
                <ListFilter className="mr-2 h-4 w-4" />
                Filter
                {activeFilterCount > 0 && (
                  <span className="ml-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                    {activeFilterCount}
                  </span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 z-50" align="end">
              <div className="grid gap-4">
                <div className="space-y-2">
                  <h4 className="font-medium leading-none">Filters</h4>
                  <p className="text-sm text-muted-foreground">
                    Adjust filters to refine your transaction view.
                  </p>
                </div>
                <div className="grid gap-y-4">
                  <div className="space-y-1">
                    <Label>Type</Label>
                    <RadioGroup
                      value={tempFilterType}
                      onValueChange={(value: 'all' | 'income' | 'expense') => setTempFilterType(value)}
                      className="grid grid-cols-3 gap-2"
                    >
                      {['all', 'income', 'expense'].map(type => (
                        <div key={type}>
                          <RadioGroupItem value={type} id={`filter-type-${type}`} className="peer sr-only" />
                          <Label
                            htmlFor={`filter-type-${type}`}
                            className="flex items-center justify-center rounded-md border-2 border-muted bg-popover px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary capitalize"
                          >
                            {type}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>
                  
                  <div className="space-y-1">
                    <Label htmlFor="filter-category">Category</Label>
                    <Select value={tempFilterCategory} onValueChange={setTempFilterCategory}>
                      <SelectTrigger id="filter-category" className="w-full">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {uniqueCategories.map(category => (
                          <SelectItem key={category} value={category} className="capitalize">
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1">
                     <Label htmlFor="filter-date-range">Date Range</Label>
                      <Popover> {/* Nested Popover for Calendar */}
                        <PopoverTrigger asChild>
                          <Button
                            id="filter-date-range"
                            variant={"outline"}
                            className={cn(
                              "w-full justify-start text-left font-normal",
                              !tempFilterDateRange && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {tempFilterDateRange?.from ? (
                              tempFilterDateRange.to ? (
                                <>
                                  {format(tempFilterDateRange.from, "LLL dd, y")} -{" "}
                                  {format(tempFilterDateRange.to, "LLL dd, y")}
                                </>
                              ) : (
                                format(tempFilterDateRange.from, "LLL dd, y")
                              )
                            ) : (
                              <span>Pick a date range</span>
                            )}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            initialFocus
                            mode="range"
                            defaultMonth={tempFilterDateRange?.from}
                            selected={tempFilterDateRange}
                            onSelect={setTempFilterDateRange}
                            numberOfMonths={2}
                            disabled={(date) => date > new Date() || date < new Date("2000-01-01")}
                          />
                        </PopoverContent>
                      </Popover>
                  </div>

                </div>
                <div className="flex justify-end gap-2 mt-2">
                    <Button variant="ghost" onClick={handleClearFilters}>Clear</Button>
                    <Button onClick={handleApplyFilters}>Apply</Button>
                </div>
              </div>
            </PopoverContent>
          </Popover>

          <Button onClick={handleAddTransactionClick}>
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
            transactions={filteredTransactions} 
            onEdit={handleEditTransaction}
            onDelete={handleDeleteTransaction}
          />
        </CardContent>
      </Card>
      
      <AddTransactionSheet
        isOpen={isSheetOpen}
        onOpenChange={setIsSheetOpen}
        onTransactionAdded={(newTransactionData) => {
          const newCompleteTransaction: Transaction = {
            id: String(Date.now()), 
            userId: 'dummyUser', 
            date: newTransactionData.date,
            description: newTransactionData.description,
            category: newTransactionData.category,
            amount: newTransactionData.amount,
            type: newTransactionData.type,
            createdAt: new Date(), 
            updatedAt: new Date(), 
          };
          setTransactions(prev => 
            [newCompleteTransaction, ...prev].sort((a,b) => {
                const dateA = a.date instanceof Date ? a.date : a.date.toDate();
                const dateB = b.date instanceof Date ? b.date : b.date.toDate();
                return dateB.getTime() - dateA.getTime();
            })
          );
          toast({ title: "Transaction added successfully!"});
          setIsSheetOpen(false); 
        }}
      />

      {/* Placeholder for pagination - to be implemented with actual data fetching */}
      <div className="flex justify-center mt-4">
        <Button variant="outline" disabled={true}>Previous</Button>
        <span className="px-4 py-2 text-sm text-muted-foreground">Page 1 of {filteredTransactions.length > 0 ? Math.ceil(filteredTransactions.length / 10) : 1}</span>
        <Button variant="outline" disabled={true}>Next</Button>
      </div>
    </div>
  );
}
