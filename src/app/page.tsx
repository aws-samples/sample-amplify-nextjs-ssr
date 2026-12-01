import Link from 'next/link';
import SliceArt from '@/components/SliceArt';
import { shop } from '@/shop';

// The home page is the same for everyone, so Next.js builds it once at build time (static).
export default function HomePage() {
  return (
    <>
      <section className="hero">
        <h1>{shop.heroTitle}</h1>
        <p>{shop.heroText}</p>
      </section>

      <SliceArt />
      <p className="hint">↑ psst… click the big hole</p>

      <section className="slice-contents">
        <h2>{shop.ingredientsTitle}</h2>
        <ul className="chips">
          {shop.ingredients.map((item) => (
            <li key={item.name} className="chip">
              <span className="dot" style={{ background: item.color }} />
              {item.name}
            </li>
          ))}
        </ul>
        <Link href="/shop" className="pill-button">
          take me to the shop
        </Link>
      </section>
    </>
  );
}
