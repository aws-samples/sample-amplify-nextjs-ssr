import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="intro">
      <h1>Page not found</h1>
      <p>
        That page does not exist. <Link href="/">See all products</Link>.
      </p>
    </section>
  );
}
