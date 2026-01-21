import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'TX Simulator - Multi-Chain Transaction Simulator',
  description: 'Simulate transactions across EVM, Solana, Tron, and Sui chains before sending them on-chain.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased grid-bg">
        {children}
      </body>
    </html>
  );
}
