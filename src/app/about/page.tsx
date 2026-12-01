import type { Metadata } from 'next';
import { shop } from '@/shop';

export const metadata: Metadata = { title: 'About' };

// This page has no request data, so Next.js builds it once at build time (static).
export default function AboutPage() {
  return (
    <article className="about">
      <h1>About {shop.name}</h1>
      {shop.about.map((line) => (
        <p key={line}>{line}</p>
      ))}
    </article>
  );
}
