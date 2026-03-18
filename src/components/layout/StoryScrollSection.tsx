'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function StoryScrollSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress through this specific container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    // Start tracking when top of container hits bottom of viewport
    // End when bottom of container hits top of viewport
    offset: ["start start", "end end"]
  });

  // Background Opacity Transitions (Crossfade)
  const bgOpacity1 = useTransform(scrollYProgress, [0, 0.3, 0.4], [1, 1, 0]);
  const bgOpacity2 = useTransform(scrollYProgress, [0.3, 0.5, 0.7, 0.8], [0, 1, 1, 0]);
  const bgOpacity3 = useTransform(scrollYProgress, [0.7, 0.9, 1], [0, 1, 1]);

  // Text Animations (Fade up, stay, fade up/out)
  const text1Y = useTransform(scrollYProgress, [0, 0.2, 0.35], [50, 0, -50]);
  const text1Opacity = useTransform(scrollYProgress, [0, 0.1, 0.25, 0.35], [0, 1, 1, 0]);

  const text2Y = useTransform(scrollYProgress, [0.3, 0.5, 0.65], [50, 0, -50]);
  const text2Opacity = useTransform(scrollYProgress, [0.3, 0.4, 0.55, 0.65], [0, 1, 1, 0]);

  const text3Y = useTransform(scrollYProgress, [0.65, 0.85, 1], [50, 0, -50]);
  const text3Opacity = useTransform(scrollYProgress, [0.65, 0.75, 0.9, 1], [0, 1, 1, 0]);

  // Image Parallax / Scale
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section ref={containerRef} className="relative h-[400vh] bg-background">
      {/* Sticky Container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        
        {/* Background Layers */}
        {/* We use colored shapes/gradients as "images" since we just have the hero-bg currently */}
        <motion.div 
          style={{ opacity: bgOpacity1, scale: imageScale }} 
          className="absolute inset-0 bg-[#EBE7E0] origin-center"
        >
          {/* Decorative element substituting for material close-up */}
          <div className="absolute inset-0 opacity-10 flex text-[40vh] uppercase items-center justify-center font-serif tracking-tighter mix-blend-multiply">
            Wood
          </div>
        </motion.div>

        <motion.div 
          style={{ opacity: bgOpacity2, scale: imageScale }} 
          className="absolute inset-0 bg-[#D4CEC4] origin-center"
        >
          <div className="absolute inset-0 opacity-10 flex text-[40vh] uppercase items-center justify-center font-serif tracking-tighter mix-blend-multiply">
            Linen
          </div>
        </motion.div>

        <motion.div 
          style={{ opacity: bgOpacity3, scale: imageScale }} 
          className="absolute inset-0 bg-[#C4BDB0] origin-center"
        >
          <div className="absolute inset-0 opacity-10 flex text-[40vh] uppercase items-center justify-center font-serif tracking-tighter mix-blend-multiply">
            Stone
          </div>
        </motion.div>

        {/* Overlay to ensure text readability */}
        <div className="absolute inset-0 bg-background/40 backdrop-blur-[2px] z-10"></div>

        <div className="relative z-20 container mx-auto px-6 lg:px-12 h-full flex flex-col justify-center max-w-4xl text-center">
          
          {/* Frame 1 */}
          <motion.div 
            style={{ opacity: text1Opacity, y: text1Y }}
            className="absolute inset-x-6 flex flex-col items-center justify-center h-full pt-10"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl mb-6 md:mb-8 leading-tight font-serif">
              Rooted in Nature
            </h2>
            <p className="text-base sm:text-lg md:text-xl opacity-80 leading-relaxed max-w-2xl">
              Our journey begins with the raw material. Selecting sustainably grown, premium hardwoods that possess unique grain structures—meaning no two pieces we craft are ever exactly alike.
            </p>
          </motion.div>

          {/* Frame 2 */}
          <motion.div 
            style={{ opacity: text2Opacity, y: text2Y }}
            className="absolute inset-x-6 flex flex-col items-center justify-center h-full pt-10"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl mb-6 md:mb-8 leading-tight font-serif">
              Masterful Joinery
            </h2>
            <p className="text-base sm:text-lg md:text-xl opacity-80 leading-relaxed max-w-2xl">
              We rely on traditional woodworking techniques perfected over centuries. Interlocking joints not only provide unwavering strength but stand as visual testaments to human craftsmanship.
            </p>
          </motion.div>

          {/* Frame 3 */}
          <motion.div 
            style={{ opacity: text3Opacity, y: text3Y }}
            className="absolute inset-x-6 flex flex-col items-center justify-center h-full pt-10"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl mb-6 md:mb-8 leading-tight font-serif">
              Sculpted for Life
            </h2>
            <p className="text-base sm:text-lg md:text-xl opacity-80 leading-relaxed max-w-2xl">
              An object should improve your environment both functionally and sculpturally. Our furniture is designed to mature elegantly, adopting the natural patina of your daily life.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
