'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu, X, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { usePathname, useRouter } from 'next/navigation';

export default function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const pathname = usePathname();
  const router = useRouter();

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
      setMobileMenuOpen(false);
      setSearchQuery('');
    }
  };

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Collection', href: '/products' },
    { name: 'Story', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <motion.header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-[0.21, 0.47, 0.32, 0.98]",
          isScrolled ? "bg-background/90 backdrop-blur-md border-b border-foreground/5 py-3 shadow-[0_2px_10px_rgba(0,0,0,0.02)]" : "bg-transparent py-8"
        )}
      >
        <div className="container mx-auto px-6 lg:px-12 flex items-center justify-between">
          <Link href="/" className={cn(
            "font-serif tracking-wide uppercase font-medium transition-all duration-700 ease-[0.21, 0.47, 0.32, 0.98]",
            isScrolled ? "text-2xl" : "text-3xl"
          )}>
            ShreeJi
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                className={cn(
                  "text-sm uppercase tracking-widest transition-colors hover:text-accent",
                  pathname === link.href ? "text-accent" : "text-foreground/80"
                )}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Icons & Actions */}
          <div className="hidden md:flex items-center gap-6">
            {isSearchOpen ? (
              <form onSubmit={handleSearch} className="flex items-center relative">
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="SEARCH..."
                  aria-label="Search items"
                  autoFocus
                  className="bg-transparent border-b border-foreground/30 focus:border-foreground outline-none pb-1 w-48 text-sm transition-colors uppercase tracking-widest placeholder:text-foreground/30 pr-6"
                />
                <button type="button" aria-label="Close search" onClick={() => setIsSearchOpen(false)} className="absolute right-0 top-0 text-foreground/50 hover:text-foreground pb-1">
                  <X size={16} />
                </button>
              </form>
            ) : (
              <button 
                aria-label="Search" 
                className="hover:text-accent transition-colors"
                onClick={() => setIsSearchOpen(true)}
              >
                <Search size={22} strokeWidth={1} />
              </button>
            )}
            <Link href="/contact" className="text-sm uppercase tracking-widest hover:text-accent transition-colors border-b border-transparent hover:border-accent pb-1">
              Enquire
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            aria-label="Toggle Menu"
            className="md:hidden z-50 text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} strokeWidth={1} /> : <Menu size={28} strokeWidth={1} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <motion.div 
        initial={{ opacity: 0, clipPath: "circle(0% at 100% 0)" }}
        animate={{ 
          opacity: mobileMenuOpen ? 1 : 0, 
          clipPath: mobileMenuOpen ? "circle(150% at 100% 0)" : "circle(0% at 100% 0)" 
        }}
        transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        className="fixed inset-0 z-40 bg-secondary flex flex-col justify-center items-center gap-10 md:hidden"
      >
        {navLinks.map((link, i) => (
          <motion.div
            key={link.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: mobileMenuOpen ? 1 : 0, y: mobileMenuOpen ? 0 : 20 }}
            transition={{ duration: 0.4, delay: mobileMenuOpen ? 0.3 + (i * 0.1) : 0 }}
          >
            <Link 
              href={link.href} 
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                "font-serif text-5xl transition-colors",
                pathname === link.href ? "text-accent" : "text-foreground hover:text-accent"
              )}
            >
              {link.name}
            </Link>
          </motion.div>
        ))}
        
        {/* Mobile Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: mobileMenuOpen ? 1 : 0, y: mobileMenuOpen ? 0 : 20 }}
          transition={{ duration: 0.4, delay: mobileMenuOpen ? 0.3 + (navLinks.length * 0.1) : 0 }}
          className="w-3/4 max-w-xs mt-8"
        >
          <form onSubmit={handleSearch} className="relative border-b border-foreground/30 pb-2 flex items-center w-full">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="SEARCH COLLECTION..."
              aria-label="Search Collection"
              className="bg-transparent outline-none w-full text-sm uppercase tracking-widest placeholder:text-foreground/50 pr-8 focus:placeholder:text-foreground"
            />
            <button type="submit" aria-label="Submit Search" className="absolute right-0 text-foreground/70 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/50 rounded-sm">
              <Search size={20} strokeWidth={1} />
            </button>
          </form>
        </motion.div>
      </motion.div>
    </>
  );
}
