import type { Metadata } from 'next';
import { Poppins } from 'next/font/google'; // Changed from Geist to Poppins
import './globals.css';
import { AuthProvider } from '@/contexts/auth-context';
import { Toaster } from '@/components/ui/toaster';
import { ThemeProvider } from '@/components/theme-provider';

const poppins = Poppins({ // Changed from Geist Sans to Poppins
  variable: '--font-poppins', // New font variable
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'], // Added common weights
});

// Removed Geist Mono as Poppins will be the primary font

export const metadata: Metadata = {
  title: 'PaisaTrack - Personal Finance Manager',
  description: 'Track your income and expenses with PaisaTrack.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${poppins.variable} antialiased`}> {/* Updated to use Poppins variable, removed mono */}
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <AuthProvider>
            {children}
            <Toaster />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
