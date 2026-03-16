'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { ScrollIndicator } from '@/components/ui/ScrollIndicator';
import { ProductGrid } from '@/components/ui/ProductGrid';
import { getFeaturedProducts } from '@/data/products';

export default function Home() {
  const featuredProducts = getFeaturedProducts();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], ["0%", "20%"]);

  const sectionReveal = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.8, ease: "easeOut" as const }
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

      {/* Brand Story Split Section */}
      <motion.section 
        {...sectionReveal}
        className="py-section container mx-auto px-6 lg:px-12"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="order-2 lg:order-1 aspect-[4/5] bg-[#EBE7E0] relative overflow-hidden group">
             {/* Text placeholder for image */}
             <div className="absolute inset-0 flex items-center justify-center text-accent/50 font-serif text-3xl">Craftsmanship</div>
          </div>
          <div className="order-1 lg:order-2 flex flex-col justify-center">
            <h2 className="text-3xl lg:text-5xl mb-8 leading-tight">Mastering<br/>Material & Form</h2>
            <p className="opacity-70 leading-relaxed mb-6">
              Our philosophy is rooted in finding the perfect balance between organic materials and refined architectural lines. From sustainably sourced woods to meticulous joinery, every piece we create is designed to elevate your spatial experience.
            </p>
            <p className="opacity-70 leading-relaxed mb-10">
              We don't just build furniture; we sculpt heirlooms that wear the passage of time elegantly, embracing the natural patina of living.
            </p>
            <div>
              <Link href="/about">
                <Button variant="outline">Our Story</Button>
              </Link>
            </div>
          </div>
        </div>
      </motion.section>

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

    </div>
  );
}
