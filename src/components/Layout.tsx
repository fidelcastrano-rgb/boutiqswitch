import { Link, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingCart, MessageCircle } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Layout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/products' },
    { name: 'About', path: '/about' },
    { name: 'Blog', path: '/blog' },
    { name: 'FAQs', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Announcement Bar */}
      <div className="bg-primary-dark text-white text-sm py-2 overflow-hidden whitespace-nowrap">
        <div className="animate-[marquee_20s_linear_infinite] inline-block">
          <span className="mx-4">US Most Trusted Disposable Supplier</span>
          <span className="mx-4">•</span>
          <span className="mx-4">Fast Shipping Worldwide</span>
          <span className="mx-4">•</span>
          <span className="mx-4">100% Authentic Products</span>
          <span className="mx-4">•</span>
          <span className="mx-4">US Most Trusted Disposable Supplier</span>
          <span className="mx-4">•</span>
          <span className="mx-4">Fast Shipping Worldwide</span>
          <span className="mx-4">•</span>
          <span className="mx-4">100% Authentic Products</span>
        </div>
      </div>

      {/* Sticky Nav */}
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b border-card-hover">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <span className="font-heading font-bold text-2xl tracking-tight text-white">
                Boutiq Switch <span className="text-accent">.</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-accent ${
                    location.pathname === link.path ? 'text-accent' : 'text-white'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/products"
                className="bg-accent text-white px-6 py-2.5 rounded-full font-medium hover:bg-accent-hover transition-colors"
              >
                Order Now
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Overlay */}
        {isMobileMenuOpen && (
          <div className="md:hidden fixed inset-0 top-[116px] bg-card z-40 p-4">
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-lg font-medium p-4 rounded-lg bg-primary ${
                    location.pathname === link.path ? 'text-accent' : 'text-white'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/products"
                className="bg-accent text-white text-center text-lg px-6 py-4 rounded-lg font-medium mt-4"
              >
                Order Now
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Floating Whatsapp Button */}
      <a
        href="https://wa.me/18437320661"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-50 bg-[#25D366] text-white px-4 py-3 rounded-full shadow-lg flex items-center gap-2 hover:bg-[#20bd5a] transition-colors"
      >
        <MessageCircle size={24} />
        <span className="hidden sm:inline font-medium">Chat with us</span>
      </a>

      {/* Footer */}
      <footer className="bg-primary-dark text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <Link to="/" className="flex items-center gap-2 mb-6">
                <span className="font-heading font-bold text-2xl tracking-tight text-white">
                  Boutiq Switch <span className="text-accent">.</span>
                </span>
              </Link>
              <p className="text-support/60 text-sm mb-6">
                US Most Trusted Disposable Supplier. Providing premium quality and authentic products nationwide.
              </p>
              <div className="text-support/60 text-sm">
                <p>Whatsapp: +1 (843) 732-0661</p>
                <p>Email: sales@boutiqswitchvapes.us</p>
              </div>
            </div>
            
            <div>
              <h3 className="font-heading font-bold text-lg mb-6">Products</h3>
              <ul className="space-y-4 text-sm text-support/60">
                <li><Link to="/products" className="hover:text-accent transition-colors">All Products</Link></li>
                <li><Link to="/products" className="hover:text-accent transition-colors">Best Sellers</Link></li>
                <li><Link to="/products" className="hover:text-accent transition-colors">New Arrivals</Link></li>
                <li><Link to="/products" className="hover:text-accent transition-colors">Bundle Deals</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-heading font-bold text-lg mb-6">Blog</h3>
              <ul className="space-y-4 text-sm text-support/60">
                <li><Link to="/blog" className="hover:text-accent transition-colors">Blog</Link></li>
                <li><Link to="/faq" className="hover:text-accent transition-colors">FAQs</Link></li>
                <li><Link to="/about" className="hover:text-accent transition-colors">Quality Control</Link></li>
                <li><Link to="/about" className="hover:text-accent transition-colors">Verification</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-heading font-bold text-lg mb-6">Company</h3>
              <ul className="space-y-4 text-sm text-support/60">
                <li><Link to="/about" className="hover:text-accent transition-colors">About Us</Link></li>
                <li><Link to="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
                <li><Link to="/terms" className="hover:text-accent transition-colors">Terms of Use</Link></li>
                <li><Link to="/privacy" className="hover:text-accent transition-colors">Privacy Policy</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-[#333] pt-8 text-center text-sm text-support/80">
            <p className="mb-2">Disclaimer: These products contain nicotine. Nicotine is an addictive chemical. You must be of legal smoking age in your territory to purchase these products.</p>
            <p>&copy; {new Date().getFullYear()} Boutiq Switch. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
