import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { getProductBySlug, getProducts } from '@/lib/supabase';
import { ProductGallery } from '@/components/ui/ProductGallery';
import { RevealSection } from '@/components/layout/RevealSection';

// Revalidate product pages every 60 seconds (ISR)
export const dynamic = 'force-dynamic';

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};
  
  return {
    title: `${product.name} | ShreeJi Furniture`,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  
  if (!product) {
    notFound();
  }

  return (
    <RevealSection className="pt-32 pb-section container mx-auto px-6 lg:px-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
        
        {/* Image Gallery */}
        <ProductGallery images={product?.images} productName={product?.name} />

        {/* Product Details */}
        <div className="lg:py-12 flex flex-col justify-start sticky top-32 h-fit">
          <div className="mb-8">
            <p className="text-xs uppercase tracking-[0.2em] mb-4 opacity-70">{product?.category}</p>
            <h1 className="text-4xl lg:text-5xl font-serif mb-6">{product?.name}</h1>
            <p className="text-lg leading-relaxed opacity-80">{product?.description}</p>
          </div>

          <div className="border-t border-b border-foreground/10 py-6 mb-10 space-y-4">
            <div className="grid grid-cols-3">
              <span className="text-xs uppercase tracking-widest opacity-60">Materials</span>
              <span className="col-span-2 text-sm">{product?.material}</span>
            </div>
            {/* Lead Time or other details can go here */}
            <div className="grid grid-cols-3">
              <span className="text-xs uppercase tracking-widest opacity-60">Lead Time</span>
              <span className="col-span-2 text-sm">Made to order (8-12 weeks)</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
             <Link href={`/contact?product=${product?.slug}`} className="flex-1">
               <Button variant="primary" className="w-full">Enquire Now</Button>
             </Link>
             <a 
               href={`https://wa.me/917668287273?text=I'm%20interested%20in%20the%20${product?.name}`} 
               target="_blank" 
               rel="noopener noreferrer"
               className="flex-[0.5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/50 rounded-sm"
             >
               <Button variant="outline" className="w-full">WhatsApp</Button>
             </a>
          </div>
          
          <p className="text-xs opacity-50 mt-6 tracking-wide">
            Pricing and dimensional specifications available upon request.
          </p>
        </div>
        
      </div>
    </RevealSection>
  );
}
