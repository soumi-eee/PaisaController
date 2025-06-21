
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
import { Save, Trash2, PlusCircle } from 'lucide-react';
import { Separator } from '@/components/ui/separator';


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
  const [newCategory, setNewCategory] = useState('');
  const [newLimit, setNewLimit] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    // When the dialog opens, clone the budgets to allow for editing without affecting the original state until save.
    if (isOpen) {
      setEditedBudgets(JSON.parse(JSON.stringify(budgets)));
      setNewCategory('');
      setNewLimit('');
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
  
  const handleRemoveBudget = (categoryToRemove: string) => {
    setEditedBudgets((prev) => prev.filter(b => b.category !== categoryToRemove));
  };

  const handleAddBudget = () => {
    const limit = Number(newLimit);
    if (!newCategory.trim()) {
      toast({ title: "Invalid Name", description: "Category name cannot be empty.", variant: 'destructive' });
      return;
    }
    if (editedBudgets.some(b => b.category.toLowerCase() === newCategory.trim().toLowerCase())) {
       toast({ title: "Category Exists", description: `A budget for "${newCategory}" already exists.`, variant: 'destructive' });
      return;
    }
    if (isNaN(limit) || limit < 0) {
      toast({ title: "Invalid Limit", description: "Please enter a valid, non-negative number for the limit.", variant: 'destructive' });
      return;
    }

    setEditedBudgets((prev) => [...prev, { category: newCategory.trim(), limit }]);
    setNewCategory('');
    setNewLimit('');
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
            Add, remove, or edit your monthly spending limits for each category.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Add new budget form */}
          <div className="space-y-2">
            <h4 className="font-medium text-sm">Add New Budget</h4>
            <div className="flex items-center gap-2">
              <Input
                placeholder="Category Name"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
              />
              <Input
                type="number"
                placeholder="Limit (₹)"
                value={newLimit}
                onChange={(e) => setNewLimit(e.target.value)}
                className="w-32"
              />
              <Button size="icon" onClick={handleAddBudget}>
                <PlusCircle className="h-4 w-4" />
                <span className="sr-only">Add Budget</span>
              </Button>
            </div>
          </div>
          
          <Separator />

          {/* Existing budgets list */}
          <ScrollArea className="h-60 w-full pr-4">
            <div className="space-y-4">
              {editedBudgets.map((budget) => (
                <div key={budget.category} className="grid grid-cols-[1fr,auto,auto] items-center gap-2">
                  <Label htmlFor={`budget-${budget.category}`} className="truncate">
                    {budget.category}
                  </Label>
                  <Input
                    id={`budget-${budget.category}`}
                    type="number"
                    value={budget.limit}
                    onChange={(e) => handleBudgetChange(budget.category, e.target.value)}
                    className="w-32"
                    placeholder="e.g., 20000"
                  />
                  <Button variant="ghost" size="icon" onClick={() => handleRemoveBudget(budget.category)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                    <span className="sr-only">Remove {budget.category}</span>
                  </Button>
                </div>
              ))}
              {editedBudgets.length === 0 && (
                 <p className="text-sm text-muted-foreground text-center py-4">No budgets added yet. Add one above to get started.</p>
              )}
            </div>
          </ScrollArea>
        </div>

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
