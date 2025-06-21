
"use client";

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import type { CategoryBudget } from '@/lib/types';
import LoadingSpinner from '@/components/ui/loading-spinner';
import { Save } from 'lucide-react';


interface ManageBudgetsDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  budgets: CategoryBudget[];
  onSave: (updatedBudgets: CategoryBudget[]) => void;
}

export default function ManageBudgetsDialog({
  isOpen,
  onOpenChange,
  budgets,
  onSave,
}: ManageBudgetsDialogProps) {
  const [editedBudgets, setEditedBudgets] = useState<CategoryBudget[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // When the dialog opens, clone the budgets to allow for editing without affecting the original state until save.
    if (isOpen) {
      setEditedBudgets(JSON.parse(JSON.stringify(budgets)));
    }
  }, [isOpen, budgets]);

  const handleBudgetChange = (category: string, value: string) => {
    const newLimit = Number(value);
    if (isNaN(newLimit)) return; // Ignore non-numeric input

    setEditedBudgets((prev) =>
      prev.map((budget) =>
        budget.category === category ? { ...budget, limit: newLimit } : budget
      )
    );
  };

  const handleSaveChanges = () => {
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      onSave(editedBudgets);
      setIsSaving(false);
      toast({
        title: 'Budgets Updated',
        description: 'Your new budget limits have been saved for this session.',
      });
    }, 500);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Manage Budgets</DialogTitle>
          <DialogDescription>
            Set your monthly spending limits for each category. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="h-72 w-full pr-4">
          <div className="space-y-4 py-4">
            {editedBudgets.map((budget) => (
              <div key={budget.category} className="grid grid-cols-3 items-center gap-4">
                <Label htmlFor={`budget-${budget.category}`} className="col-span-1 text-right">
                  {budget.category}
                </Label>
                <Input
                  id={`budget-${budget.category}`}
                  type="number"
                  value={budget.limit}
                  onChange={(e) => handleBudgetChange(budget.category, e.target.value)}
                  className="col-span-2"
                  placeholder="e.g., 20000"
                />
              </div>
            ))}
          </div>
        </ScrollArea>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSaveChanges} disabled={isSaving}>
            {isSaving ? <LoadingSpinner className="mr-2" /> : <Save className="mr-2 h-4 w-4" />}
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
