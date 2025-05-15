
"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { MoreHorizontal, Edit, Trash2, PlusCircle, MinusCircle } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import type { Transaction } from '@/lib/types';

interface RecentTransactionsListProps {
  transactions: Transaction[];
  onEdit?: (transaction: Transaction) => void;
  onDelete?: (transactionId: string) => void;
}

export default function RecentTransactionsList({ transactions, onEdit, onDelete }: RecentTransactionsListProps) {
  if (!transactions || transactions.length === 0) {
    return <p className="text-muted-foreground text-center py-8">No transactions yet. Start adding some or clear filters!</p>;
  }

  const ensureDate = (date: Date | any): Date => {
    if (date instanceof Date) {
      return date;
    }
    if (date && typeof date.toDate === 'function') {
      return date.toDate();
    }
    // Fallback for invalid date, though ideally this shouldn't happen
    return new Date();
  };

  const formatDate = (date: Date | any) => {
    return format(ensureDate(date), 'MMM dd, yyyy');
  };

  const formatTime = (date: Date | any) => {
     return format(ensureDate(date), 'p');
  };


  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[150px]">Date</TableHead>
          <TableHead>Description / Category</TableHead>
          <TableHead className="hidden sm:table-cell text-center">Type</TableHead>
          <TableHead className="text-right w-[120px]">Amount</TableHead>
          {(onEdit || onDelete) && <TableHead className="text-right w-[80px]">Actions</TableHead>}
        </TableRow>
      </TableHeader>
      <TableBody>
        {transactions.map((transaction) => (
          <TableRow key={transaction.id}>
            <TableCell>
              <div className="font-medium">{formatDate(transaction.date)}</div>
              <div className="hidden text-sm text-muted-foreground md:inline">
                {formatTime(transaction.date)}
              </div>
            </TableCell>
            <TableCell>
              <div className="font-medium">{transaction.description || transaction.category}</div>
              {transaction.description && <div className="text-sm text-muted-foreground">{transaction.category}</div>}
            </TableCell>
            <TableCell className="hidden sm:table-cell text-center">
              <Badge
                variant="outline"
                className={cn(
                  "capitalize bg-transparent", // Common: transparent background, override variant's default bg
                  transaction.type === 'income'
                    ? 'border-positive text-positive hover:bg-positive hover:text-positive-foreground'
                    : 'border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground'
                )}
              >
                {transaction.type === 'income' ? <PlusCircle className="mr-1 h-3.5 w-3.5" /> : <MinusCircle className="mr-1 h-3.5 w-3.5" />}
                {transaction.type}
              </Badge>
            </TableCell>
            <TableCell className={cn(
                "text-right font-semibold",
                transaction.type === 'income' ? 'text-positive' : 'text-destructive'
              )}>
              {transaction.type === 'income' ? '+' : '-'}₹{Math.abs(transaction.amount).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </TableCell>
            {(onEdit || onDelete) && (
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" aria-label={`Actions for transaction ${transaction.id}`}>
                      <MoreHorizontal className="h-4 w-4" />
                      <span className="sr-only">Actions</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    {onEdit && (
                      <DropdownMenuItem onClick={() => onEdit(transaction)} disabled={!onEdit}>
                        <Edit className="mr-2 h-4 w-4" /> Edit
                      </DropdownMenuItem>
                    )}
                    {onDelete && (
                      <DropdownMenuItem
                        onClick={() => transaction.id && onDelete(transaction.id)}
                        disabled={!transaction.id}
                        className="text-destructive focus:text-destructive focus:bg-destructive/10"
                      >
                        <Trash2 className="mr-2 h-4 w-4" /> Delete
                      </DropdownMenuItem>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            )}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

