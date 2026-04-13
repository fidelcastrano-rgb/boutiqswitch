import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Shield, CheckCircle2, ShoppingCart, Search } from 'lucide-react';
import { useState } from 'react';
import productsData from '../data/products.json';
import { useCart } from '../context/CartContext';

const CATEGORIES = ['All', ...new Set(productsData.flatMap(p => p.categories))];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(12);
  const { addToCart } = useCart();

  const filteredProducts = productsData.filter(p => {
    const matchesCategory = activeCategory === 'All' || p.categories.includes(activeCategory);
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         p.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <Helmet>
        <title>Shop Boutiq Switch | Premium Disposables & Carts</title>
        <meta name="description" content="Browse our full collection of authentic Boutiq Switch vapes, carts, and accessories. Fast shipping and verified authenticity." />
        <meta name="keywords" content="Boutiq Switch Vape, disposable vape USA, rechargeable vape, high puff disposable, vape flavors" />
        <link rel="canonical" href="https://boutiqswitchvapes.us/products" />
      </Helmet>

      <div className="bg-primary min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">Shop Collection</h1>
              <p className="text-support max-w-2xl">All products are 100% authentic and come with verifiable QR codes.</p>
            </div>
            <div className="relative w-full md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-support w-5 h-5" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-card border border-[#333] rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-support/50 focus:outline-none focus:border-accent transition-colors"
              />
            </div>
          </div>

          {/* Sticky Filter Bar */}
          <div className="sticky top-20 z-30 bg-primary/90 backdrop-blur-md py-4 mb-8 border-b border-[#333] overflow-x-auto">
            <div className="flex gap-2 min-w-max">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 rounded-full font-medium transition-colors ${
                    activeCategory === cat 
                      ? 'bg-primary-dark text-white' 
                      : 'bg-card text-support hover:bg-card-hover border border-[#333]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.slice(0, visibleCount).map((product) => (
              <div key={product.id} className="bg-card rounded-2xl p-6 shadow-sm hover:shadow-xl transition-shadow border border-card-hover flex flex-col">
                <div className="relative mb-6 overflow-hidden rounded-xl bg-primary aspect-square flex items-center justify-center">
                  <div className="absolute top-4 right-4 z-10 bg-[#222] text-support text-xs font-bold px-3 py-1 rounded-full">
                    {product.categories[0]}
                  </div>
                  <img 
                    src={product.image || `https://picsum.photos/seed/${product.id}/400/400`} 
                    alt={product.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                </div>
                
                <div className="flex-grow">
                  <h3 className="text-xl font-heading font-bold text-white mb-2">{product.name}</h3>
                  
                  <div className="flex items-center gap-2 mb-4 text-xs font-medium text-green-400 bg-green-900/20 w-fit px-2 py-1 rounded">
                    <Shield size={14} />
                    <span>COA Verified</span>
                  </div>
                </div>

                <div className="mt-auto pt-6 border-t border-card-hover">
                  <div className="flex items-end gap-3 mb-4">
                    <span className="text-2xl font-bold text-white">{product.price}</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <Link 
                      to={`/products/${product.id}`} 
                      className="text-center bg-card-hover text-white px-4 py-3 rounded-xl font-medium hover:bg-[#222] transition-colors"
                    >
                      View Details
                    </Link>
                    <button 
                      onClick={() => addToCart({
                        id: product.id,
                        name: product.name,
                        flavor: product.name.split('-')[1]?.trim() || 'Original',
                        price: parseFloat(product.price.replace('$', '')),
                        image: product.image || `https://picsum.photos/seed/${product.id}/400/400`
                      })}
                      className="text-center bg-accent text-white px-4 py-3 rounded-xl font-medium hover:bg-accent-hover transition-colors flex items-center justify-center gap-2"
                    >
                      <ShoppingCart size={18} />
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {visibleCount < filteredProducts.length && (
            <div className="mt-16 text-center">
              <button 
                onClick={() => setVisibleCount(prev => prev + 12)}
                className="bg-primary-dark text-white px-12 py-4 rounded-full font-bold hover:bg-accent transition-all border border-[#333]"
              >
                Load More Products
              </button>
            </div>
          )}

          {/* Trust Bar */}
          <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-[#333] pt-12">
            <div className="text-center">
              <Shield className="w-8 h-8 mx-auto text-white mb-3" />
              <h4 className="font-bold text-sm mb-1">Secure Checkout</h4>
              <p className="text-xs text-support">Encrypted payments</p>
            </div>
            <div className="text-center">
              <CheckCircle2 className="w-8 h-8 mx-auto text-white mb-3" />
              <h4 className="font-bold text-sm mb-1">Authentic Products</h4>
              <p className="text-xs text-support">Direct from source</p>
            </div>
            <div className="text-center">
              <Shield className="w-8 h-8 mx-auto text-white mb-3" />
              <h4 className="font-bold text-sm mb-1">Lab Tested</h4>
              <p className="text-xs text-support">COA available</p>
            </div>
            <div className="text-center">
              <CheckCircle2 className="w-8 h-8 mx-auto text-white mb-3" />
              <h4 className="font-bold text-sm mb-1">Fast Support</h4>
              <p className="text-xs text-support">24/7 Whatsapp</p>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
