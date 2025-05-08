"use client";

import type { Dispatch, SetStateAction } from 'react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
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
import { CalendarIcon, Save } from 'lucide-react';
import { format } from 'date-fns';
import type { Transaction } from '@/lib/types';
import { DEFAULT_EXPENSE_CATEGORIES, DEFAULT_INCOME_CATEGORIES } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import LoadingSpinner from '@/components/ui/loading-spinner';

const transactionFormSchema = z.object({
  type: z.enum(['income', 'expense'], { required_error: "Please select a transaction type."}),
  amount: z.coerce.number().positive({ message: "Amount must be positive and greater than 0." }), // Ensures positive input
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

export default function AddTransactionSheet({ isOpen, onOpenChange, onTransactionAdded }: AddTransactionSheetProps) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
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

  const onSubmit = async (data: TransactionFormValues) => {
    setIsSubmitting(true);
    try {
      // The logic to "increase amount by 10" on submit has been removed.
      // The user's request "amount should increase by 10 steps" refers to the input field's step attribute.
      const transactionData: Omit<Transaction, 'id' | 'userId' | 'createdAt' | 'updatedAt'> = {
        date: data.date,
        description: data.description || `${data.type.charAt(0).toUpperCase() + data.type.slice(1)}: ${data.category}`,
        category: data.category,
        // Amount is positive for income, negative for expense. Math.abs ensures base is positive.
        amount: data.type === 'expense' ? -Math.abs(data.amount) : Math.abs(data.amount),
        type: data.type,
      };
      
      // Simulate async operation (e.g., saving to Firestore)
      await new Promise(resolve => setTimeout(resolve, 500));

      onTransactionAdded(transactionData);
      form.reset({ // Reset form with default values or specific values
        type: 'expense',
        amount: 0,
        date: new Date(),
        category: '',
        description: '',
      }); 
      // onOpenChange(false); // The parent component will handle closing via onTransactionAdded's success path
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

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="sm:max-w-lg w-full overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Add New Transaction</SheetTitle>
          <SheetDescription>
            Enter the details of your income or expense. Click save when you&apos;re done.
          </SheetDescription>
        </SheetHeader>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 py-6 pr-2">
          <div>
            <Label>Type</Label>
            <RadioGroup
              value={form.watch('type')} // Controlled component
              onValueChange={(value: 'income' | 'expense') => form.setValue('type', value, { shouldValidate: true })}
              className="mt-2 grid grid-cols-2 gap-4"
            >
              <div>
                <RadioGroupItem value="income" id="income" className="peer sr-only" />
                <Label
                  htmlFor="income"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  Income
                </Label>
              </div>
              <div>
                <RadioGroupItem value="expense" id="expense" className="peer sr-only" />
                <Label
                  htmlFor="expense"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  Expense
                </Label>
              </div>
            </RadioGroup>
            {form.formState.errors.type && <p className="text-sm text-destructive mt-1">{form.formState.errors.type.message}</p>}
          </div>

          <div>
            <Label htmlFor="amount">Amount</Label>
            <Input
              id="amount"
              type="number"
              step="10" // Amount will increase/decrease by steps of 10
              min="0.01" // HTML5 validation for positive numbers, works with positive() in Zod
              {...form.register('amount', { valueAsNumber: true })} // Ensure value is treated as number
              className="mt-1"
              placeholder="₹0.00"
            />
            {form.formState.errors.amount && <p className="text-sm text-destructive mt-1">{form.formState.errors.amount.message}</p>}
          </div>

          <div>
            <Label htmlFor="date">Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal mt-1",
                    !form.watch('date') && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {form.watch('date') ? format(form.watch('date'), "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={form.watch('date')}
                  onSelect={(date) => date && form.setValue('date', date, { shouldValidate: true })}
                  initialFocus
                  disabled={(date) => date > new Date() || date < new Date("1900-01-01")}
                />
              </PopoverContent>
            </Popover>
            {form.formState.errors.date && <p className="text-sm text-destructive mt-1">{form.formState.errors.date.message}</p>}
          </div>
          
          <div>
            <Label htmlFor="category">Category</Label>
            <Select 
              onValueChange={(value) => form.setValue('category', value, { shouldValidate: true })}
              value={form.watch('category')} // Controlled component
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
