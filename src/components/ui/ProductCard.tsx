'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Product } from '@/lib/supabase';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  // Array is guaranteed by our supabase normalizer
  const images = product?.images ?? [];
  const firstImage = images[0];

  const imageSrc = firstImage
    ? firstImage.startsWith('http')
      ? firstImage
      : firstImage.startsWith('/images/') // prevent double slashes or duplicated prefix
        ? firstImage
        : `/images/products/${firstImage}`
    : 'https://via.placeholder.com/500x500?text=No+Image';

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        ease: 'easeOut',
      }}
      className="group flex flex-col items-center text-center cursor-pointer"
    >
      <Link
        href={`/products/${product?.slug || '#'}`}
        className="w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-foreground/50 rounded-sm block"
      >
        <div className="relative w-full aspect-[4/5] bg-[#EBE7E0] overflow-hidden mb-6 transition-all duration-[800ms] ease-[0.21,0.47,0.32,0.98] group-hover:shadow-[0_30px_60px_rgba(0,0,0,0.12)]">

          <motion.div className="w-full h-full transition-transform duration-[1200ms] ease-[0.21,0.47,0.32,0.98] group-hover:scale-[1.05]">

            <img
              src={imageSrc}
              alt={product?.name || 'Product image'}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-center"
            />

          </motion.div>

          {/* Overlay */}
          <div className="absolute inset-0 bg-foreground/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10" />

          {/* CTA */}
          <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-all duration-700 translate-y-4 group-hover:translate-y-0 z-20">
            <div className="bg-background/95 backdrop-blur-sm text-foreground text-xs tracking-widest font-medium uppercase py-4 w-full text-center">
              View Product
            </div>
          </div>
        </div>

        <h3 className="font-serif text-2xl mb-2 group-hover:text-accent transition-colors">
          {product?.name}
        </h3>

        <p className="text-sm opacity-60 tracking-widest uppercase">
          {product?.category}
        </p>
      </Link>
    </motion.div>
  );
}