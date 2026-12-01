import type { Metadata } from 'next';
import type { CSSProperties, ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { shop } from '@/shop';
import './globals.css';

export const metadata: Metadata = {
  title: { default: shop.name, template: `%s | ${shop.name}` },
  description: shop.description,
};

const colors = {
  '--accent': shop.colors.accent,
  '--bg': shop.colors.background,
  '--surface': shop.colors.surface,
  '--text': shop.colors.text,
} as CSSProperties;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" style={colors}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Comic+Neue:wght@400;700&display=swap" />
      </head>
      <body>
        <header className="site-header">
          <div className="wrap header-row">
            <Link href="/" className="brand" aria-label={`${shop.name} home`}>
              <Image src="/logo.png" alt={shop.name} width={96} height={96} priority />
            </Link>
            <nav>
              <Link href="/">home</Link>
              <Link href="/shop">shop</Link>
            </nav>
          </div>
        </header>
        <main className="wrap">{children}</main>
        <footer className="site-footer">
          <div className="wrap footer-row">
            <span>
              © {shop.name} · <Link href="/about">about</Link>
            </span>
            <span>{shop.footerNote}</span>
          </div>
          <div className="wrap">
            <p>This is a sample app. The products and prices are made up.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
