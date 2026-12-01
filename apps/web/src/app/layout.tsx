import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Dewem',
  description: 'Dewem application foundation',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-dewem-background text-dewem-ink min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
