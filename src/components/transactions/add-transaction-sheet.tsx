// src/components/transactions/add-transaction-sheet.tsx
"use client";

import type { Dispatch, SetStateAction } from 'react';
import { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter, SheetClose } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { CalendarIcon, Save, AlertTriangle, Info, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';
import type { Transaction, CategoryBudget } from '@/lib/types';
import { DEFAULT_EXPENSE_CATEGORIES, DEFAULT_INCOME_CATEGORIES, DUMMY_BUDGET_LIMITS } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import LoadingSpinner from '@/components/ui/loading-spinner';
import { Progress } from '@/components/ui/progress';

const transactionFormSchema = z.object({
  type: z.enum(['income', 'expense'], { required_error: "Please select a transaction type."}),
  amount: z.coerce.number().positive({ message: "Amount must be positive and greater than 0." }),
  date: z.date({ required_error: "Please select a date." }),
  category: z.string().min(1, { message: "Please select or enter a category." }),
  description: z.string().optional(),
});

type TransactionFormValues = z.infer<typeof transactionFormSchema>;

interface AddTransactionSheetProps {
  isOpen: boolean;
  onOpenChange: Dispatch<SetStateAction<boolean>>;
  onTransactionAdded: (transaction: Omit<Transaction, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => void;
}

const NEARING_LIMIT_THRESHOLD = 0.8; // 80%

export default function AddTransactionSheet({ isOpen, onOpenChange, onTransactionAdded }: AddTransactionSheetProps) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedCategoryBudget, setSelectedCategoryBudget] = useState<CategoryBudget | null>(null);
  const [budgetStatus, setBudgetStatus] = useState<{
    percentage: number;
    message: string;
    severity: 'info' | 'nearing' | 'exceeded';
  } | null>(null);

  const form = useForm<TransactionFormValues>({
    resolver: zodResolver(transactionFormSchema),
    defaultValues: {
      type: 'expense',
      amount: 0,
      date: new Date(),
      category: '',
      description: '',
    },
  });

  const transactionType = form.watch('type');
  const currentCategory = form.watch('category');
  const currentAmount = form.watch('amount');

  useEffect(() => {
    if (transactionType === 'expense' && currentCategory) {
      const budget = DUMMY_BUDGET_LIMITS.find(b => b.category === currentCategory);
      setSelectedCategoryBudget(budget || null);
    } else {
      setSelectedCategoryBudget(null);
    }
  }, [transactionType, currentCategory]);

  useEffect(() => {
    if (transactionType === 'expense' && selectedCategoryBudget && currentAmount > 0) {
      const percentage = (currentAmount / selectedCategoryBudget.limit) * 100;
      let message = `This transaction uses ${percentage.toFixed(0)}% of your ${selectedCategoryBudget.category} budget (₹${selectedCategoryBudget.limit.toLocaleString('en-IN')}).`;
      let severity: 'info' | 'nearing' | 'exceeded' = 'info';

      if (percentage > 100) {
        message = `Warning: This transaction exceeds your ${selectedCategoryBudget.category} budget by ₹${(currentAmount - selectedCategoryBudget.limit).toLocaleString('en-IN')}!`;
        severity = 'exceeded';
      } else if (percentage >= NEARING_LIMIT_THRESHOLD * 100) {
        message = `Notice: This transaction uses ${percentage.toFixed(0)}% of your ${selectedCategoryBudget.category} budget. You're nearing the limit of ₹${selectedCategoryBudget.limit.toLocaleString('en-IN')}.`;
        severity = 'nearing';
      }
      setBudgetStatus({ percentage, message, severity });
    } else {
      setBudgetStatus(null);
    }
  }, [transactionType, selectedCategoryBudget, currentAmount]);


  const onSubmit = async (data: TransactionFormValues) => {
    setIsSubmitting(true);
    try {
      const transactionData: Omit<Transaction, 'id' | 'userId' | 'createdAt' | 'updatedAt'> = {
        date: data.date,
        description: data.description || `${data.type.charAt(0).toUpperCase() + data.type.slice(1)}: ${data.category}`,
        category: data.category,
        amount: data.type === 'expense' ? -Math.abs(data.amount) : Math.abs(data.amount),
        type: data.type,
      };

      await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API call

      onTransactionAdded(transactionData); // Propagate to parent

      // Budget alert toast on successful submission
      if (data.type === 'expense' && selectedCategoryBudget) {
        const amount = Math.abs(transactionData.amount);
        if (amount > selectedCategoryBudget.limit) {
          toast({
            title: "Budget Exceeded!",
            description: `Your expense for ${data.category} (₹${amount.toLocaleString('en-IN')}) is over the budget of ₹${selectedCategoryBudget.limit.toLocaleString('en-IN')}.`,
            variant: "destructive",
            duration: 7000,
          });
        } else if (amount >= selectedCategoryBudget.limit * NEARING_LIMIT_THRESHOLD) {
           toast({
            title: "Nearing Budget Limit",
            description: `Your expense for ${data.category} (₹${amount.toLocaleString('en-IN')}) is close to the budget of ₹${selectedCategoryBudget.limit.toLocaleString('en-IN')}.`,
            variant: "default", // Or a custom 'warning' variant if defined
            duration: 7000,
          });
        }
      }
      
      form.reset({
        type: 'expense',
        amount: 0,
        date: new Date(),
        category: '',
        description: '',
      });
      setSelectedCategoryBudget(null);
      setBudgetStatus(null);
    } catch (error) {
      console.error("Error adding transaction:", error);
      toast({
        title: "Error",
        description: "Failed to add transaction. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  
  const getBudgetStatusColor = () => {
    if (!budgetStatus) return 'text-muted-foreground';
    switch (budgetStatus.severity) {
      case 'exceeded': return 'text-destructive';
      case 'nearing': return 'text-orange-500'; // Consider adding this color to tailwind.config if used often
      default: return 'text-primary';
    }
  };
  
  const getProgressColorClass = () => {
    if (!budgetStatus) return 'bg-primary'; // Default progress bar color
    switch (budgetStatus.severity) {
      case 'exceeded': return 'bg-destructive';
      case 'nearing': return 'bg-orange-500'; // Tailwind orange
      default: return 'bg-primary';
    }
  };


  return (
    <Sheet open={isOpen} onOpenChange={(open) => {
      onOpenChange(open);
      if (!open) { // Reset form state when sheet is closed
        form.reset({ type: 'expense', amount: 0, date: new Date(), category: '', description: '' });
        setSelectedCategoryBudget(null);
        setBudgetStatus(null);
      }
    }}>
      <SheetContent side="right" className="sm:max-w-lg w-full overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Add New Transaction</SheetTitle>
          <SheetDescription>
            Enter the details of your income or expense. Click save when you&apos;re done.
          </SheetDescription>
        </SheetHeader>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 py-6 pr-2">
          {/* Type RadioGroup */}
          <Controller
            name="type"
            control={form.control}
            render={({ field }) => (
              <div>
                <Label>Type</Label>
                <RadioGroup
                  value={field.value}
                  onValueChange={(value: 'income' | 'expense') => {
                    field.onChange(value);
                    form.setValue('category', '', { shouldValidate: true }); // Reset category on type change
                  }}
                  className="mt-2 grid grid-cols-2 gap-4"
                >
                  <div>
                    <RadioGroupItem value="income" id="income" className="peer sr-only" />
                    <Label
                      htmlFor="income"
                      className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                    >
                      Income
                    </Label>
                  </div>
                  <div>
                    <RadioGroupItem value="expense" id="expense" className="peer sr-only" />
                    <Label
                      htmlFor="expense"
                      className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                    >
                      Expense
                    </Label>
                  </div>
                </RadioGroup>
                {form.formState.errors.type && <p className="text-sm text-destructive mt-1">{form.formState.errors.type.message}</p>}
              </div>
            )}
          />

          {/* Amount Input */}
          <div>
            <Label htmlFor="amount">Amount</Label>
            <Input
              id="amount"
              type="number"
              min="0.01"
              step="0.01"
              {...form.register('amount', { valueAsNumber: true })}
              className="mt-1"
              placeholder="₹0.00"
            />
            {form.formState.errors.amount && <p className="text-sm text-destructive mt-1">{form.formState.errors.amount.message}</p>}
          </div>
          
          {/* Date Picker */}
          <Controller
            name="date"
            control={form.control}
            render={({ field }) => (
              <div>
                <Label htmlFor="date">Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal mt-1",
                        !field.value && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={(date) => date && field.onChange(date)}
                      initialFocus
                      disabled={(date) => date > new Date() || date < new Date("1900-01-01")}
                    />
                  </PopoverContent>
                </Popover>
                {form.formState.errors.date && <p className="text-sm text-destructive mt-1">{form.formState.errors.date.message}</p>}
              </div>
            )}
          />

          {/* Category Select */}
           <Controller
            name="category"
            control={form.control}
            render={({ field }) => (
              <div>
                <Label htmlFor="category">Category</Label>
                <Select
                  onValueChange={(value) => field.onChange(value)}
                  value={field.value}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {(transactionType === 'income' ? DEFAULT_INCOME_CATEGORIES : DEFAULT_EXPENSE_CATEGORIES).map(cat => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {form.formState.errors.category && <p className="text-sm text-destructive mt-1">{form.formState.errors.category.message}</p>}
              </div>
            )}
          />

          {/* Budget Status Section - Appears for expenses with category and amount */}
          {transactionType === 'expense' && selectedCategoryBudget && currentAmount > 0 && budgetStatus && (
            <div className="space-y-2 mt-4 p-3 border rounded-md bg-muted/50">
              <Label className="font-semibold text-sm">Budget Status: {selectedCategoryBudget.category}</Label>
              <Progress value={budgetStatus.percentage > 100 ? 100 : budgetStatus.percentage} className="h-2 [&>div]:bg-[var(--progress-color)]" style={{ '--progress-color': `hsl(var(--${budgetStatus.severity === 'exceeded' ? 'destructive' : budgetStatus.severity === 'nearing' ? 'orange-500-hsl' : 'primary'}))` } as React.CSSProperties} />
              <div className={cn("text-xs flex items-center", getBudgetStatusColor())}>
                {budgetStatus.severity === 'exceeded' && <AlertTriangle className="mr-1 h-3.5 w-3.5" />}
                {budgetStatus.severity === 'nearing' && <Info className="mr-1 h-3.5 w-3.5" />}
                {budgetStatus.severity === 'info' && <CheckCircle className="mr-1 h-3.5 w-3.5" />}
                {budgetStatus.message}
              </div>
               <p className="text-xs text-muted-foreground">
                Limit: ₹{selectedCategoryBudget.limit.toLocaleString('en-IN')}
              </p>
            </div>
          )}


          {/* Description Textarea */}
          <div>
            <Label htmlFor="description">Description (Optional)</Label>
            <Textarea
              id="description"
              {...form.register('description')}
              className="mt-1"
              placeholder="e.g., Weekly groceries, Dinner with friends"
            />
             {form.formState.errors.description && <p className="text-sm text-destructive mt-1">{form.formState.errors.description.message}</p>}
          </div>

          <SheetFooter className="pt-4">
            <SheetClose asChild>
              <Button type="button" variant="outline">Cancel</Button>
            </SheetClose>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? <LoadingSpinner className="mr-2 h-4 w-4" /> : <Save className="mr-2 h-4 w-4" />}
              Save Transaction
            </Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
}
