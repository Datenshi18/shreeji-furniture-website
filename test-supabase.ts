import { getFeaturedProducts } from './src/lib/supabase';

async function main() {
  const products = await getFeaturedProducts();
  console.log(JSON.stringify(products, null, 2));
}

main();
