import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'Sabarish P | Cyber Security, Full Stack & AI Agent Developer',
  description:
    'Full-stack personal portfolio of Sabarish P — B.Tech. CSE with Specialization in Cyber Security undergraduate, ArmorIQ Campus Ambassador, and Algorand Blockchain Club Lead.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${poppins.className} bg-[#080808] text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
