import { getProducts } from '@/lib/supabase';
import { ProductListing } from '@/components/ui/ProductListing';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Collection | ShreeJi Furniture',
  description: 'Explore our full collection of premium finely crafted luxury furniture.',
};

export default async function ProductsPage() {
  const products = await getProducts();
  return <ProductListing initialProducts={products} />;
}
