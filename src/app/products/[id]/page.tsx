import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { formatPrice, getProduct } from '@/products';

// Render each product page on the server for every request.
export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);
  return product ? { title: product.name, description: product.summary } : { title: 'Not found' };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  return (
    <article className="product">
      <p>
        <Link href="/shop">← back to the shop</Link>
      </p>
      <div className="product-row">
        <Image
          src={product.image}
          alt={product.name}
          width={800}
          height={800}
          sizes="(max-width: 800px) 100vw, 50vw"
          priority
        />
        <div>
          <h1>{product.name}</h1>
          <p className="price">{formatPrice(product.price)}</p>
          <p>{product.description}</p>
          {product.weight && <p className="muted">Size: {product.weight}</p>}
          {product.sizes && <p className="muted">Sizes: {product.sizes}</p>}
          {product.ingredients && (
            <>
              <h2>Ingredients</h2>
              <p>{product.ingredients.join(', ')}</p>
            </>
          )}
          {!product.available && <p className="badge">sold out</p>}
        </div>
      </div>
    </article>
  );
}
