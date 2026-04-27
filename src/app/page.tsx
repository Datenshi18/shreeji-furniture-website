import { getFeaturedProducts, getNewArrivals } from '@/lib/supabase';
import { HomeClient } from './HomeClient';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const featuredProducts = await getFeaturedProducts();
  const newArrivals = await getNewArrivals();

  return <HomeClient featuredProducts={featuredProducts} newArrivals={newArrivals} />;
}
