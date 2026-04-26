import type {Metadata} from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Local Pips - Know what\'s happening around you',
  description: 'Connect with your neighbors, share updates, and stay informed about your local community within a 5-10 km radius.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-[#F8F9FA] text-[#333333] antialiased`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
