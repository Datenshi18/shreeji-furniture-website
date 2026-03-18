import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-section mt-auto">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="col-span-1 lg:col-span-1">
            <h3 className="text-3xl font-serif mb-6 uppercase tracking-wider">ShreeJi</h3>
            <p className="text-sm opacity-70 mb-8 max-w-xs leading-relaxed">
              Crafting premium luxury furniture that blends timeless design with supreme comfort.
            </p>
          </div>
          
          <div>
            <h4 className="text-sm uppercase tracking-widest mb-6 border-b border-background/20 pb-4 inline-block">Collection</h4>
            <ul className="space-y-4">
              <li><Link href="/products?category=chairs" className="text-sm opacity-70 hover:opacity-100 hover:text-accent transition-colors">Chairs</Link></li>
              <li><Link href="/products?category=sofas" className="text-sm opacity-70 hover:opacity-100 hover:text-accent transition-colors">Sofas</Link></li>
              <li><Link href="/products?category=tables" className="text-sm opacity-70 hover:opacity-100 hover:text-accent transition-colors">Tables</Link></li>
              <li><Link href="/products?category=storage" className="text-sm opacity-70 hover:opacity-100 hover:text-accent transition-colors">Storage</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm uppercase tracking-widest mb-6 border-b border-background/20 pb-4 inline-block">Company</h4>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-sm opacity-70 hover:opacity-100 hover:text-accent transition-colors">Our Story</Link></li>
              <li><Link href="/contact" className="text-sm opacity-70 hover:opacity-100 hover:text-accent transition-colors">Contact</Link></li>
              <li><Link href="#" className="text-sm opacity-70 hover:opacity-100 hover:text-accent transition-colors">Press</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm uppercase tracking-widest mb-6 border-b border-background/20 pb-4 inline-block">Newsletter</h4>
            <p className="text-sm opacity-70 mb-4">Subscribe to receive updates on new collections and exclusive event invitations.</p>
            <form className="flex mt-2 border-b border-background/40 pb-2 focus-within:border-accent transition-colors w-full">
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                aria-label="Email Address for Newsletter"
                className="bg-transparent border-none outline-none text-sm w-full placeholder:text-background/50 placeholder:tracking-widest"
              />
              <button type="submit" aria-label="Subscribe to Newsletter" className="uppercase text-xs tracking-widest hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-background/50 rounded-sm px-2">
                Join
              </button>
            </form>
          </div>
          
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-background/10 pt-8 text-xs opacity-50 tracking-widest uppercase">
          <p>&copy; {new Date().getFullYear()} ShreeJi Furniture. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="https://www.instagram.com/shreeji_furniture_and_decors?igsh=dThwN24zc2hiZGVk&utm_source=qr" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background/50 rounded-sm">Instagram</a>
            <Link href="#" className="hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background/50 rounded-sm">Pinterest</Link>
            <Link href="#" className="hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background/50 rounded-sm">Facebook</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
