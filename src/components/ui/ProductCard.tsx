'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Product } from '@/data/products';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
      className="group flex flex-col items-center text-center cursor-pointer"
    >
      <Link href="/contact" className="w-full">
        <div className="relative w-full aspect-[4/5] bg-[#EBE7E0] overflow-hidden mb-6 transition-shadow duration-700 group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)]">
          <motion.div 
            className="w-full h-full transition-transform duration-700 ease-[0.21,0.47,0.32,0.98] group-hover:scale-105"
          >
            {product.images[0] && (
              <Image 
                src={product.images[0]} 
                alt={product.name} 
                fill 
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                placeholder="blur"
                blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkOMqQAQADKgF2Oqj6yAAAAABJRU5ErkJggg=="
              />
            )}
          </motion.div>
          
          {/* Subtle Overlay */}
          <div className="absolute inset-0 bg-foreground/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10" />
          
          {/* Quick View CTA */}
          <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-all duration-700 translate-y-4 group-hover:translate-y-0 z-20">
            <div className="bg-background/95 backdrop-blur-sm text-foreground text-xs tracking-widest font-medium uppercase py-4 w-full text-center">
              View Product
            </div>
          </div>
        </div>
        
        <h3 className="font-serif text-2xl mb-2 group-hover:text-accent transition-colors">{product.name}</h3>
        <p className="text-sm opacity-60 tracking-widest uppercase">{product.category}</p>
      </Link>
    </motion.div>
  );
}
