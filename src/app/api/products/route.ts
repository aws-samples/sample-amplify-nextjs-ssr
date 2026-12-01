import { getProduct, getProducts } from '@/products';

// Run on the server for every request.
export const dynamic = 'force-dynamic';

// GET /api/products returns every product.
// GET /api/products?id=country-loaf returns one product, or 404.
export function GET(request: Request) {
  const id = new URL(request.url).searchParams.get('id');

  if (id === null) {
    return Response.json(getProducts());
  }

  const product = getProduct(id);
  if (!product) {
    return Response.json({ error: `No product with id "${id}"` }, { status: 404 });
  }
  return Response.json(product);
}
