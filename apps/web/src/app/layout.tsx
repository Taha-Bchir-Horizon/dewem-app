import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Formora',
  description: 'Formora application foundation',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-formora-background text-formora-ink min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
