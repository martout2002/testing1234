import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';


// Optimize font loading with next/font
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'testing1234',
  description: 'its a boilerplate app for you to start on your journey',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    
    <html lang="en" className={inter.variable}>
      <body className={inter.className}>{children}</body>
    </html>
    
  );
}
