"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Settings,
  IndianRupee, // Changed from Coins
  LogOut,
  Sun,
  Moon,
  CreditCard,
  BarChart3,
  PieChart,
  PanelLeft
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useAuth } from '@/contexts/auth-context';
import { useTheme } from "next-themes";
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { useState } from 'react';


const mainNavItems = [
  { href: '/dashboard', label: 'Overview', icon: Home },
  { href: '/dashboard/transactions', label: 'Transactions', icon: CreditCard },
  { href: '/dashboard/reports', label: 'Reports', icon: BarChart3 },
  { href: '/dashboard/budgets', label: 'Budgets', icon: PieChart, disabled: true },
];

const secondaryNavItems = [
  { href: '/dashboard/settings', label: 'Settings', icon: Settings },
];

export default function Header() {
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const getInitials = (name?: string | null) => {
    if (!name) return 'PT'; // PaisaTrack
    const names = name.split(' ');
    if (names.length === 1) return names[0].substring(0, 2).toUpperCase();
    return names[0][0].toUpperCase() + names[names.length - 1][0].toUpperCase();
  };

  const NavLink = ({ href, label, icon: Icon, disabled, onClick }: { href: string, label: string, icon: React.ElementType, disabled?: boolean, onClick?: () => void }) => (
    <Link
      href={disabled ? "#" : href}
      className={cn(
        "flex items-center gap-4 px-2.5",
        pathname === href ? "text-foreground" : "text-muted-foreground hover:text-foreground",
        disabled && "text-muted-foreground/50 cursor-not-allowed hover:text-muted-foreground/50"
      )}
      aria-disabled={disabled}
      tabIndex={disabled ? -1 : undefined}
      onClick={(e) => {
        if (disabled) e.preventDefault();
        if (onClick) onClick();
        if (!disabled) setIsSheetOpen(false);
      }}
    >
      <Icon className="h-5 w-5" />
      {label}{disabled ? " (Soon)" : ""}
    </Link>
  );

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6 print:hidden">
      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetTrigger asChild>
          <Button size="icon" variant="outline" className="sm:hidden" aria-label="Toggle Menu">
            <PanelLeft className="h-5 w-5" />
            <span className="sr-only">Toggle Menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="sm:max-w-xs">
          <nav className="grid gap-6 text-lg font-medium">
            <Link
              href="/dashboard"
              className="group flex h-10 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:text-base"
              onClick={() => setIsSheetOpen(false)}
              aria-label="PaisaTrack Home"
            >
              <IndianRupee className="h-6 w-6 transition-all group-hover:scale-110" /> {/* Changed from Coins */}
              <span className="font-bold">PaisaTrack</span>
            </Link>
            {mainNavItems.map((item) => (
              <NavLink key={item.href} {...item} />
            ))}
             <DropdownMenuSeparator />
             {secondaryNavItems.map((item) => (
              <NavLink key={item.href} {...item} />
            ))}
          </nav>
        </SheetContent>
      </Sheet>
      
      <div className="relative ml-auto flex items-center gap-2 md:grow-0">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          className="rounded-full"
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
        >
          <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="overflow-hidden rounded-full"
              aria-label="User menu"
            >
              <Avatar className="h-8 w-8">
                <AvatarImage src={user?.photoURL || undefined} alt={user?.displayName || 'User avatar'} />
                <AvatarFallback>{getInitials(user?.displayName)}</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>{user?.displayName || user?.email || 'My Account'}</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/dashboard/settings">
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={logout}>
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
