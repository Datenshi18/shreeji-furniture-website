'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ProductGalleryProps {
  images?: string[] | string | null;
  productName?: string;
}

export function ProductGallery({ images: rawImages, productName = "Product" }: ProductGalleryProps) {
  let imagesArray: string[] = [];
  if (Array.isArray(rawImages)) {
    imagesArray = rawImages;
  } else if (typeof rawImages === 'string') {
    imagesArray = rawImages.replace(/[{}"'[\]]/g, '').split(',').map(s => s.trim()).filter(Boolean);
  }

  imagesArray = imagesArray.map(img => img.includes('/images/products') ? img : `/images/products/${img}`);
  const images = imagesArray.length > 0 ? imagesArray : ["https://via.placeholder.com/500x500?text=No+Image"];

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="flex flex-col gap-6">
      {/* Primary Image */}
      <div className="relative aspect-[4/5] bg-[#EBE7E0] w-full overflow-hidden">
        <AnimatePresence mode="wait">
          {images[activeIndex] ? (
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <Image 
                src={images[activeIndex]} 
                alt={`${productName} view ${activeIndex + 1}`}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                placeholder="blur"
                blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkOMqQAQADKgF2Oqj6yAAAAABJRU5ErkJggg=="
              />
            </motion.div>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center opacity-30 text-2xl font-serif">Image {activeIndex + 1}</div>
          )}
        </AnimatePresence>
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              aria-label={`View ${productName} image ${idx + 1}`}
              className={cn(
                "relative w-24 aspect-square flex-shrink-0 bg-[#EBE7E0] overflow-hidden transition-all duration-300",
                activeIndex === idx ? "ring-1 ring-foreground ring-offset-2" : "opacity-60 hover:opacity-100"
              )}
            >
              <Image 
                src={img} 
                alt={`Thumbnail ${idx + 1}`}
                fill
                className="object-cover"
                sizes="96px"
                placeholder="blur"
                blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkOMqQAQADKgF2Oqj6yAAAAABJRU5ErkJggg=="
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
