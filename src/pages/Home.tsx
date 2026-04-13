import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Shield, Truck, Award, CheckCircle2, ArrowRight } from 'lucide-react';
import featuredProducts from '../data/featured-products.json';
import SEOContent from '../components/SEOContent';

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Boutiq Switch | US Most Trusted Disposable Supplier</title>
        <meta name="description" content="Boutiq Switch is the US most trusted disposable vape supplier. Shop authentic Boutiq Carts, Boutiq v5, and Boutiq v4 with fast worldwide shipping." />
        <meta name="keywords" content="Boutiq Switch, Boutiq Carts, boutiq v5, boutiq v4, boutiq switch vapes, boutiq disposable" />
        <link rel="canonical" href="https://boutiqswitchvapes.us/" />
      </Helmet>

      {/* Hero Section */}
      <section className="relative bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none flex items-center justify-center">
          <span className="font-heading font-black text-[20vw] whitespace-nowrap">BOUTIQ</span>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent font-medium text-sm mb-6">
                <Shield size={16} />
                <span>US Most Trusted Supplier</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-heading font-bold text-white leading-tight mb-6">
                Premium Quality.<br />
                <span className="text-accent">Verified Authentic.</span>
              </h1>
              <p className="text-lg text-support mb-8 max-w-lg">
                Experience the standard in disposable technology. Engineered for consistency, verified for safety, and delivered with trust.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/products" className="bg-accent text-white px-8 py-4 rounded-full font-medium hover:bg-accent-hover transition-colors flex items-center gap-2">
                  Shop Collection <ArrowRight size={20} />
                </Link>
                <a href="https://wa.me/18437320661" className="bg-card text-white border border-[#333] px-8 py-4 rounded-full font-medium hover:border-primary-dark transition-colors">
                  Email, Whatsapp and Text
                </a>
              </div>
              
              <div className="mt-12 flex items-center gap-6 text-sm text-support font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="text-green-500" size={20} />
                  <span>Lab Tested</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="text-green-500" size={20} />
                  <span>QR Verified</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square bg-gradient-to-tr from-primary-dark/10 to-accent/10 rounded-full absolute inset-0 blur-3xl"></div>
              <img 
                src="/images/herro.webp" 
                alt="Boutiq Switch Premium Device" 
                className="relative z-10 w-full h-auto object-cover rounded-2xl shadow-2xl"
                referrerPolicy="no-referrer"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Horizontal Scroll Strip */}
      <div className="bg-primary-dark text-white py-12 overflow-hidden">
        <div className="flex gap-8 animate-[marquee_30s_linear_infinite] whitespace-nowrap px-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center gap-12">
              <div className="flex items-center gap-4">
                <Shield className="text-accent" size={32} />
                <div>
                  <h4 className="font-heading font-bold text-lg">100% Authentic</h4>
                  <p className="text-sm text-support/60">Direct from manufacturer</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Truck className="text-accent" size={32} />
                <div>
                  <h4 className="font-heading font-bold text-lg">Fast Shipping</h4>
                  <p className="text-sm text-support/60">Worldwide delivery</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Award className="text-accent" size={32} />
                <div>
                  <h4 className="font-heading font-bold text-lg">Premium Quality</h4>
                  <p className="text-sm text-support/60">Lab tested & verified</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Features/Precision Section */}
      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <img 
                src="/images/BoutiqV3_optimized_50.webp" 
                alt="Precision Engineering" 
                className="w-full h-auto rounded-2xl shadow-xl"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl font-heading font-bold text-white mb-6">Engineered for Precision.</h2>
              <p className="text-support mb-8 text-lg">
                Our devices are built with industry-leading technology to ensure a consistent, reliable experience from the first draw to the last. We prioritize safety and quality above all else.
              </p>
              <ul className="space-y-4">
                {[
                  'Advanced ceramic heating elements',
                  'Medical-grade materials',
                  'Rigorous quality control protocols',
                  'Anti-leak technology'
                ].map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="text-accent shrink-0 mt-1" size={20} />
                    <span className="text-support font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <Link to="/about" className="text-white font-bold hover:text-accent transition-colors flex items-center gap-2">
                  Learn about our standards <ArrowRight size={20} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-24 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-white mb-4">Featured Collection</h2>
            <p className="text-support max-w-2xl mx-auto">Discover our most popular devices, verified for authenticity and ready to ship.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product, idx) => (
              <div key={idx} className="bg-card rounded-2xl p-6 shadow-sm hover:shadow-xl transition-shadow border border-card-hover group">
                <div className="relative mb-6 overflow-hidden rounded-xl">
                  <div className="absolute top-4 left-4 z-10 bg-primary-dark text-white text-xs font-bold px-3 py-1 rounded-full">
                    Featured
                  </div>
                  <img 
                    src={product.image || `https://picsum.photos/seed/product${idx}/400/400`} 
                    alt={product.name} 
                    className="w-full h-auto object-cover aspect-square group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-xl font-heading font-bold text-white mb-2">{product.name}</h3>
                <div className="flex items-center justify-between mt-6 pt-6 border-t border-card-hover">
                  <span className="text-2xl font-bold text-white">{product.price}</span>
                  <Link to={`/products/${product.id}`} className="bg-card-hover text-white px-4 py-2 rounded-lg font-medium hover:bg-accent hover:text-white transition-colors">
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/products" className="inline-flex items-center gap-2 text-white font-bold hover:text-accent transition-colors">
              View All Products <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Bento Grid */}
      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 bg-primary-dark text-white rounded-3xl p-10 flex flex-col justify-between relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-3xl font-heading font-bold mb-4">Verify Authenticity</h3>
                <p className="text-support/60 max-w-md mb-8">Every Boutiq product comes with a unique QR code. Scan to verify authenticity and view lab results instantly.</p>
                <Link to="/about" className="inline-flex bg-card text-white px-6 py-3 rounded-full font-medium hover:bg-card-hover transition-colors">
                  Learn How to Verify
                </Link>
              </div>
              <Shield className="absolute -bottom-10 -right-10 text-white/10 w-64 h-64" />
            </div>
            
            <div className="bg-accent/5 rounded-3xl p-10 flex flex-col justify-center items-center text-center">
              <Truck className="text-accent w-16 h-16 mb-6" />
              <h3 className="text-2xl font-heading font-bold text-white mb-2">Fast Shipping</h3>
              <p className="text-support">Orders process within 24 hours. Worldwide delivery available.</p>
            </div>
            
            <div className="bg-primary rounded-3xl p-10 flex flex-col justify-center items-center text-center">
              <Award className="text-white w-16 h-16 mb-6" />
              <h3 className="text-2xl font-heading font-bold text-white mb-2">Lab Tested</h3>
              <p className="text-support">Rigorous third-party testing for purity and consistency.</p>
            </div>
            
            <div className="md:col-span-2 bg-primary-dark text-white rounded-3xl p-10 relative overflow-hidden">
              <img 
                src="/images/wholesale.webp" 
                alt="Wholesale" 
                className="absolute inset-0 w-full h-full object-cover opacity-40"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="relative z-10 h-full flex flex-col justify-center">
                <h3 className="text-3xl font-heading font-bold mb-4">Wholesale Inquiries</h3>
                <p className="text-support/60 max-w-md mb-8">Looking to stock Boutiq Switch? Contact our sales team for bulk pricing and distribution opportunities.</p>
                <div>
                  <Link to="/contact" className="inline-flex bg-accent text-white px-6 py-3 rounded-full font-medium hover:bg-accent-hover transition-colors">
                    Contact Sales
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-accent text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Ready to Experience the Best?</h2>
          <p className="text-xl text-white/90 mb-10">Join thousands of satisfied customers who trust Boutiq Switch for their premium disposable needs.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/products" className="bg-card text-accent px-8 py-4 rounded-full font-bold hover:bg-card-hover transition-colors text-lg">
              Shop Now
            </Link>
            <a href="https://wa.me/18437320661" className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold hover:bg-card/10 transition-colors text-lg">
              Email, Whatsapp and Text
            </a>
          </div>
        </div>
      </section>

      <SEOContent />
    </>
  );
}
