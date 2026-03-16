import Image from 'next/image';
import { RevealSection } from '@/components/layout/RevealSection';

export const metadata = {
  title: 'Our Story | ShreeJi Furniture',
  description: 'The heritage, craftsmanship, and philosophy behind ShreeJi Furniture.',
};

export default function AboutPage() {
  return (
    <div className="pt-32 pb-section flex flex-col min-h-screen">
      
      {/* Hero Section */}
      <RevealSection className="container mx-auto px-6 lg:px-12 mb-24 lg:mb-32">
        <h1 className="text-5xl md:text-7xl lg:text-8xl mb-12 font-serif text-center">Our Heritage</h1>
        <div className="aspect-[21/9] bg-[#CBC1B5] relative w-full overflow-hidden mb-16">
          <div className="absolute inset-0 flex items-center justify-center opacity-40 text-xl font-serif">Workshop Image</div>
        </div>
      </RevealSection>

      {/* Philosophy Section */}
      <RevealSection className="container mx-auto px-6 lg:px-12 mb-24 lg:mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 lg:col-start-2">
            <h2 className="text-3xl font-serif mb-6 uppercase tracking-widest text-[#B08A5B]">The Philosophy</h2>
          </div>
          <div className="lg:col-span-6 flex flex-col gap-6">
            <p className="text-xl md:text-2xl leading-relaxed">
              We started with a singular vision: to create furniture that transcends trends and becomes a permanent, beloved fixture in your home.
            </p>
            <p className="opacity-70 leading-relaxed md:text-lg">
              At ShreeJi, we reject mass production in favor of meticulous craftsmanship. We believe that true luxury lies in the quality of materials, the precision of joinery, and the timeless elegance of uncompromised design. Every piece is a testament to the artisans who dedicate hours to shaping, sanding, and finishing.
            </p>
          </div>
        </div>
      </RevealSection>

      {/* Materials Section */}
      <RevealSection className="bg-foreground text-background py-section">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="flex flex-col gap-8">
              <h2 className="text-4xl md:text-5xl font-serif">Uncompromising<br />Materials</h2>
              <p className="opacity-80 leading-relaxed max-w-lg">
                We source our wood exclusively from sustainably managed forests, prioritizing American Walnut, European Oak, and Solid Ash. Our textiles are milled in small batches to ensure the highest tactile quality, moving seamlessly from Belgian linen to premium boucle.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-square bg-[#EBE7E0] opacity-80 relative">
                 <div className="absolute inset-0 flex items-center justify-center text-foreground font-serif text-sm">Oak Texture</div>
              </div>
              <div className="aspect-square bg-accent opacity-80 relative translate-y-8">
                 <div className="absolute inset-0 flex items-center justify-center text-foreground font-serif text-sm">Walnut Grain</div>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>
      
    </div>
  );
}
