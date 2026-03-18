'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { Product } from '@/data/products';
import { ProductGrid } from '@/components/ui/ProductGrid';
import { RevealSection } from '@/components/layout/RevealSection';

interface ProductListingProps {
  initialProducts: Product[];
}

const CATEGORIES = ['All', 'Chairs', 'Sofas', 'Tables', 'Storage', 'Lighting'];

export function ProductListing({ initialProducts }: ProductListingProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  
  const [mounted, setMounted] = useState(false);
  
  // Safely reading params on the client side
  const categoryParam = searchParams.get('category') || 'All';
  const searchParam = searchParams.get('search') || '';

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleCategoryClick = (cat: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (cat === 'All') {
      params.delete('category');
    } else {
      params.set('category', cat);
    }
    // preserve search query
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  if (!mounted) {
    // Return un-filtered grid before hydration to avoid hydration mismatch
    return (
      <RevealSection className="pt-32 pb-section container mx-auto px-6 lg:px-12 flex flex-col min-h-screen">
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-7xl mb-6 font-serif">The Collection</h1>
          <p className="opacity-70 max-w-2xl leading-relaxed">
            Each piece in our collection is crafted with unwavering attention to detail. 
            We believe in timeless designs that speak directly to the senses.
          </p>
        </div>

        <div className="flex gap-8 mb-12 border-b border-foreground/10 pb-4 overflow-x-auto hide-scrollbar">
          {CATEGORIES.map((cat, i) => (
            <button 
              key={cat}
              className={`text-sm tracking-widest uppercase pb-4 -mb-[17px] whitespace-nowrap transition-colors ${i === 0 ? 'border-b border-foreground text-foreground' : 'text-foreground/50 hover:text-foreground'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <ProductGrid products={initialProducts} columns={4} />
      </RevealSection>
    );
  }

  // Filter products based on URL params
  let filteredProducts = initialProducts;

  if (categoryParam !== 'All') {
    filteredProducts = filteredProducts.filter(
      p => p.category.toLowerCase() === categoryParam.toLowerCase()
    );
  }

  if (searchParam) {
    const q = searchParam.toLowerCase();
    filteredProducts = filteredProducts.filter(
      p => p.name.toLowerCase().includes(q) || 
           p.description.toLowerCase().includes(q) ||
           p.material.toLowerCase().includes(q)
    );
  }

  return (
    <RevealSection className="pt-32 pb-section container mx-auto px-6 lg:px-12 flex flex-col min-h-screen">
      <div className="mb-16">
        <h1 className="text-4xl md:text-5xl lg:text-7xl mb-6 font-serif">The Collection</h1>
        <p className="opacity-70 max-w-2xl leading-relaxed">
          Each piece in our collection is crafted with unwavering attention to detail. 
          We believe in timeless designs that speak directly to the senses.
        </p>
        
        {searchParam && (
          <div className="mt-8 text-lg opacity-80">
            Showing results for: <span className="font-semibold text-foreground">"{searchParam}"</span>
          </div>
        )}
      </div>

      <div className="flex gap-8 mb-12 border-b border-foreground/10 pb-4 overflow-x-auto hide-scrollbar">
        {CATEGORIES.map((cat) => (
          <button 
            key={cat}
            onClick={() => handleCategoryClick(cat)}
            aria-pressed={categoryParam === cat}
            className={`text-sm tracking-widest uppercase pb-4 -mb-[17px] whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/50 rounded-t-sm ${
              categoryParam === cat 
                ? 'border-b border-foreground text-foreground' 
                : 'text-foreground/50 hover:text-foreground'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filteredProducts.length > 0 ? (
        <ProductGrid products={filteredProducts} columns={4} />
      ) : (
        <div className="py-20 text-center">
          <p className="text-xl opacity-60">No pieces found matching your criteria.</p>
          <button 
            onClick={() => router.push(pathname)}
            className="mt-6 text-sm uppercase tracking-widest border-b border-foreground pb-1"
          >
            Clear Filters
          </button>
        </div>
      )}
      
    </RevealSection>
  );
}
