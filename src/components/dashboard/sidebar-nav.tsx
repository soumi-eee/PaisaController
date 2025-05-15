"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Settings,
  IndianRupee, // Changed from Coins
  CreditCard,
  BarChart3,
  PieChart
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

const mainNavItems = [
  { href: '/dashboard', label: 'Overview', icon: Home },
  { href: '/dashboard/transactions', label: 'Transactions', icon: CreditCard },
  { href: '/dashboard/reports', label: 'Reports', icon: BarChart3 },
  { href: '/dashboard/budgets', label: 'Budgets', icon: PieChart, disabled: true },
];

const secondaryNavItems = [
  { href: '/dashboard/settings', label: 'Settings', icon: Settings },
];

export default function SidebarNav() {
  const pathname = usePathname();

  const NavItem = ({ item }: { item: typeof mainNavItems[0]}) => (
    <TooltipProvider delayDuration={0}>
       <Tooltip>
        <TooltipTrigger asChild>
          <Link
            href={item.disabled ? "#" : item.href}
            className={cn(
              'flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8',
              pathname === item.href && 'bg-accent text-accent-foreground',
              item.disabled && 'cursor-not-allowed opacity-50 hover:text-muted-foreground'
            )}
            aria-disabled={item.disabled}
            tabIndex={item.disabled ? -1 : undefined}
            onClick={(e) => item.disabled && e.preventDefault()}
            aria-label={item.label}
          >
            <item.icon className="h-5 w-5" />
            <span className="sr-only">{item.label}</span>
          </Link>
        </TooltipTrigger>
        <TooltipContent side="right">{item.label}{item.disabled ? " (Soon)" : ""}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
  
  return (
    <aside className="fixed inset-y-0 left-0 z-10 hidden w-14 flex-col border-r bg-background sm:flex print:hidden">
      <nav className="flex flex-col items-center gap-4 px-2 sm:py-5">
        <Link
          href="/dashboard"
          className="group flex h-9 w-9 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:h-8 md:w-8 md:text-base"
          aria-label="PaisaTrack Home"
        >
          <IndianRupee className="h-5 w-5 transition-all group-hover:scale-110" /> {/* Changed from Coins */}
          <span className="sr-only">PaisaTrack</span>
        </Link>
        {mainNavItems.map((item) => (
          <NavItem key={item.href} item={item} />
        ))}
      </nav>
      <nav className="mt-auto flex flex-col items-center gap-4 px-2 sm:py-5">
        {secondaryNavItems.map((item) => (
          <NavItem key={item.href} item={item} />
        ))}
      </nav>
    </aside>
  );
}
