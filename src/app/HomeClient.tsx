'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { ScrollIndicator } from '@/components/ui/ScrollIndicator';
import { ProductGrid } from '@/components/ui/ProductGrid';
import { StoryScrollSection } from '@/components/layout/StoryScrollSection';
import { Product } from '@/lib/supabase';

interface HomeClientProps {
  featuredProducts: Product[];
  newArrivals: Product[];
}

export function HomeClient({ featuredProducts, newArrivals }: HomeClientProps) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], ["0%", "20%"]);

  const sectionReveal = {
    initial: { opacity: 0, y: 50 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 1.2, ease: [0.21, 0.47, 0.32, 0.98] as const }
  };

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Hero Section */}
      <section className="relative h-[100vh] w-full flex flex-col justify-center items-center text-center overflow-hidden">
        <motion.div 
          style={{ y, scale: 1.15 }} 
          className="absolute inset-0 z-0 bg-[#EBE7E0] origin-top"
        >
          <Image
            src="/hero-bg.png"
            alt="Premium Furniture Minimalist Living Room"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-foreground/5 to-background/60 z-10"></div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="container relative z-20 px-6 flex flex-col items-center"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl mb-6 mx-auto leading-[0.9] text-foreground mix-blend-difference">
            The Art of <br />
            Living Well
          </h1>
          <p className="text-sm md:text-base max-w-lg mx-auto mb-10 tracking-widest opacity-80 uppercase mix-blend-difference pb-8">
            Timeless craftsmanship meeting contemporary design.
          </p>
          <Link href="/products">
            <Button variant="primary" size="lg">Explore Collection</Button>
          </Link>
        </motion.div>
        <ScrollIndicator />
      </section>

      {/* Advanced Apple-style Story Scroll Section */}
      <StoryScrollSection />

      {/* Featured Products */}
      <motion.section 
        {...sectionReveal}
        className="py-section bg-secondary/10"
      >
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-3xl lg:text-5xl mb-4">Curated Collection</h2>
              <p className="opacity-70 max-w-xl">
                Discover pieces that define the ShreeJi signature aesthetic — a perfect equilibrium of utility and uncompromising luxury.
              </p>
            </div>
            <Link href="/products">
              <Button variant="link" className="pb-1 uppercase tracking-widest text-xs">View All</Button>
            </Link>
          </div>
          
          <ProductGrid products={featuredProducts} columns={3} />
        </div>
      </motion.section>

      {/* New Arrivals Section */}
      <motion.section 
        {...sectionReveal}
        className="py-section container mx-auto px-6 lg:px-12"
      >
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-3xl lg:text-5xl mb-4">New Arrivals</h2>
            <p className="opacity-70 max-w-xl">
              Fresh perspectives on classic forms. Explore our latest additions designed to inspire modern living spaces.
            </p>
          </div>
          <Link href="/products?sort=newest">
            <Button variant="link" className="pb-1 uppercase tracking-widest text-xs">Shop New</Button>
          </Link>
        </div>
        
        {/* Using ProductGrid to display new arrivals */}
        <ProductGrid products={newArrivals} columns={3} />
      </motion.section>

      {/* Testimonials Section */}
      <motion.section
        {...sectionReveal}
        className="py-section bg-secondary/10 relative overflow-hidden"
      >
        <div className="container mx-auto px-6 lg:px-12 text-center max-w-4xl relative z-10">
          <div className="mb-12">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" className="mx-auto text-accent opacity-50" xmlns="http://www.w3.org/2000/svg">
              <path d="M14.017 18L14.017 10.609C14.017 4.905 17.748 1.039 23 0L23.995 2.151C21.563 3.068 20 5.789 20 8H24V18H14.017ZM0 18V10.609C0 4.905 3.748 1.038 9 0L9.996 2.151C7.563 3.068 6 5.789 6 8H9.983L9.983 18L0 18Z"/>
            </svg>
          </div>
          <h3 className="text-2xl md:text-3xl lg:text-4xl leading-relaxed font-serif mb-8">
            "The level of craftsmanship and attention to detail is truly exceptional. The Oak Lounge Chair has completely transformed the ambiance of our living room, providing both sculptural beauty and profound comfort."
          </h3>
          <p className="uppercase tracking-widest text-sm font-medium">Elena Rostova</p>
          <p className="text-xs opacity-60 mt-1 uppercase tracking-widest">Interior Architect, NYC</p>
        </div>
      </motion.section>

      {/* Contact CTA Section */}
      <motion.section
        {...sectionReveal}
        className="py-section container mx-auto px-6 lg:px-12 text-center"
      >
        <div className="max-w-2xl mx-auto flex flex-col items-center">
          <h2 className="text-4xl lg:text-6xl mb-6 font-serif">Visit Our Showroom</h2>
          <p className="opacity-70 mb-10 leading-relaxed text-lg">
            Experience the tactile reality of our collections. Schedule a private consultation with our design specialists to find the perfect pieces for your space.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
            <Link href="/contact">
              <Button variant="primary" size="lg" className="w-full sm:w-auto">Book Appointment</Button>
            </Link>
            <Link href="/products">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">View Catalog</Button>
            </Link>
          </div>
        </div>
      </motion.section>

    </div>
  );
}
