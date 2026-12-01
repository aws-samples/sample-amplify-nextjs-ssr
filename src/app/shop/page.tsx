import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { shop } from '@/shop';
import { formatPrice, getProducts } from '@/products';

export const metadata: Metadata = { title: 'The shop' };

// Render this page on the server for every request.
export const dynamic = 'force-dynamic';

export default function ShopPage() {
  const products = getProducts();

  return (
    <>
      <section className="intro">
        <p>
          <Link href="/">← back to the slice</Link>
        </p>
        <h1>the shop</h1>
        <p>{shop.tagline}</p>
      </section>

      <ul className="grid">
        {products.map((product, index) => (
          <li key={product.id} className="card">
            <Link href={`/products/${product.id}`} className="card-link">
              <Image
                src={product.image}
                alt={product.name}
                width={600}
                height={600}
                sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 25vw"
                priority={index < 4}
              />
              <div className="card-body">
                <h2>{product.name}</h2>
                <p>{product.summary}</p>
              </div>
            </Link>
            <div className="card-foot">
              <p className="price">
                {formatPrice(product.price)}
                {!product.available && <span className="badge">sold out this week</span>}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
