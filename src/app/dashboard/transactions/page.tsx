import TransactionsPageClient from './page.client';
// Required for Server Components that import Client Components
// import type { Metadata } from 'next'; // Not needed if no metadata here

// export const metadata: Metadata = {
//   title: 'Transactions | PaisaTrack',
//   description: 'Manage all your financial transactions.',
// };

export default function TransactionsPage() {
  return <TransactionsPageClient />;
}
