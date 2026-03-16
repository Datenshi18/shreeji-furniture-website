import { products } from '@/data/products';
import { ProductGrid } from '@/components/ui/ProductGrid';
import { RevealSection } from '@/components/layout/RevealSection';

export const metadata = {
  title: 'Collection | ShreeJi Furniture',
  description: 'Explore our full collection of premium finely crafted luxury furniture.',
};

export default function ProductsPage() {
  return (
    <RevealSection className="pt-32 pb-section container mx-auto px-6 lg:px-12 flex flex-col min-h-screen">
      <div className="mb-16">
        <h1 className="text-4xl md:text-5xl lg:text-7xl mb-6 font-serif">The Collection</h1>
        <p className="opacity-70 max-w-2xl leading-relaxed">
          Each piece in our collection is crafted with unwavering attention to detail. 
          We believe in timeless designs that speak directly to the senses.
        </p>
      </div>

      {/* Category filters would go here - keeping it simple for now */}
      <div className="flex gap-8 mb-12 border-b border-foreground/10 pb-4 overflow-x-auto hide-scrollbar">
        {['All', 'Chairs', 'Sofas', 'Tables', 'Storage', 'Lighting'].map((cat, i) => (
          <button 
            key={cat}
            className={`text-sm tracking-widest uppercase pb-4 -mb-[17px] whitespace-nowrap transition-colors ${i === 0 ? 'border-b border-foreground text-foreground' : 'text-foreground/50 hover:text-foreground'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <ProductGrid products={products} columns={4} />
      
    </RevealSection>
  );
}
