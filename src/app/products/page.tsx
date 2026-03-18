import { products } from '@/data/products';
import { ProductListing } from '@/components/ui/ProductListing';

export const metadata = {
  title: 'Collection | ShreeJi Furniture',
  description: 'Explore our full collection of premium finely crafted luxury furniture.',
};

export default function ProductsPage() {
  return <ProductListing initialProducts={products} />;
}
