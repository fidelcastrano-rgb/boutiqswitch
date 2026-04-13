import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Shield, CheckCircle2, Truck, AlertTriangle, ArrowLeft, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import productsData from '../data/products.json';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { slug } = useParams();
  const product = productsData.find(p => p.id === slug) || productsData[0];
  const [activeVariant, setActiveVariant] = useState(0);
  const [activeTab, setActiveTab] = useState('contents');
  const { addToCart } = useCart();

  const images = [
    product.image || `https://picsum.photos/seed/${product.id}1/800/800`
  ];

  const variants = [
    { name: 'Single', multiplier: 1, discount: 0 },
    { name: '3-Pack (Save 10%)', multiplier: 3, discount: 0.10 },
    { name: '10-Pack (Save 20%)', multiplier: 10, discount: 0.20 }
  ];

  const basePrice = parseFloat(product.price.replace('$', ''));
  const currentVariant = variants[activeVariant];
  const variantPrice = basePrice * currentVariant.multiplier * (1 - currentVariant.discount);

  const handleAddToCart = () => {
    for (let i = 0; i < currentVariant.multiplier; i++) {
      addToCart({
        id: product.id,
        name: product.name,
        flavor: product.name.split('-')[1]?.trim() || 'Original',
        price: basePrice * (1 - currentVariant.discount),
        image: images[0]
      });
    }
  };

  return (
    <>
      <Helmet>
        <title>{product.seoTitle}</title>
        <meta name="description" content={product.seoMetaDesc} />
        <meta name="keywords" content={product.seoKeywords} />
        <link rel="canonical" href={`https://boutiqswitchvapes.us/products/${slug}`} />
      </Helmet>

      <div className="bg-card min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <Link to="/products" className="inline-flex items-center gap-2 text-support hover:text-white mb-8 transition-colors">
            <ArrowLeft size={20} /> Back to Products
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-24">
            {/* Left: Images */}
            <div>
              <div className="bg-primary rounded-3xl overflow-hidden mb-4 aspect-square">
                <img 
                  src={images[0]} 
                  alt={product.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Right: Info */}
            <div>
              <div className="inline-block bg-card-hover text-support text-xs font-bold px-3 py-1 rounded-full mb-4">
                {product.categories[0]}
              </div>
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">{product.name}</h1>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-end gap-2">
                  <span className="text-3xl font-bold text-white">${variantPrice.toFixed(2)}</span>
                  {activeVariant > 0 && (
                    <span className="text-support/80 line-through mb-1">${(basePrice * currentVariant.multiplier).toFixed(2)}</span>
                  )}
                </div>
                <div className="bg-green-900/30 text-green-400 text-sm font-bold px-3 py-1 rounded-full flex items-center gap-1">
                  <CheckCircle2 size={16} /> In Stock
                </div>
              </div>

              <div className="prose prose-sm text-support mb-8" dangerouslySetInnerHTML={{ __html: product.seoDesc }} />

              {/* Variants */}
              <div className="mb-8">
                <h3 className="font-bold text-sm text-white mb-3">Select Quantity</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {variants.map((variant, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveVariant(idx)}
                      className={`px-4 py-3 rounded-xl border-2 text-sm font-medium transition-colors ${
                        activeVariant === idx 
                          ? 'border-primary-dark bg-primary-dark/5 text-white' 
                          : 'border-[#333] text-support hover:border-[#444]'
                      }`}
                    >
                      {variant.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-4 mb-12">
                <button 
                  onClick={handleAddToCart}
                  className="bg-accent text-white px-8 py-4 rounded-xl font-bold hover:bg-accent-hover transition-colors flex items-center justify-center gap-2 text-lg"
                >
                  <ShoppingCart size={24} />
                  Add to Cart
                </button>
              </div>

              {/* Info Boxes */}
              <div className="space-y-4 mb-8">
                <div className="border-l-4 border-accent bg-accent/5 p-4 rounded-r-xl">
                  <h4 className="font-bold text-white flex items-center gap-2 mb-1">
                    <Truck size={18} className="text-accent" /> How Ordering Works
                  </h4>
                  <p className="text-sm text-support">Add items to your cart, then click the cart icon to send your order directly to our sales team via Email, Whatsapp and Text. We'll confirm your order details, calculate shipping, and provide secure payment options.</p>
                </div>
                <div className="border-l-4 border-red-500 bg-red-950/30 p-4 rounded-r-xl">
                  <h4 className="font-bold text-red-400 flex items-center gap-2 mb-1">
                    <AlertTriangle size={18} /> Safety Protocol
                  </h4>
                  <p className="text-sm text-red-400">Never buy from unverified sources. Always check the QR code on your packaging to ensure authenticity.</p>
                </div>
              </div>

              <button className="w-full bg-card-hover text-white px-6 py-4 rounded-xl font-bold hover:bg-[#222] transition-colors flex items-center justify-center gap-2">
                <Shield size={20} /> View Certificate of Analysis (COA)
              </button>
            </div>
          </div>

          {/* Tabs Section */}
          <div className="mb-24">
            <div className="flex border-b border-[#333] mb-8">
              {['contents', 'storage', 'supply chain'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-8 py-4 font-bold text-sm uppercase tracking-wider transition-colors ${
                    activeTab === tab 
                      ? 'border-b-2 border-primary-dark text-white' 
                      : 'text-support hover:text-white'
                  }`}
                >
                  {tab.replace('-', ' ')}
                </button>
              ))}
            </div>
            <div className="prose max-w-none text-support">
              {activeTab === 'contents' && (
                <p>Each package contains one (1) authentic Boutiq Switch device. Devices are pre-charged and ready to use out of the box. Packaging includes a verifiable QR code for authenticity checking.</p>
              )}
              {activeTab === 'storage' && (
                <p>Store at room temperature away from direct sunlight. Do not leave in hot vehicles. Keep out of reach of children and pets. Store upright when possible to prevent clogging.</p>
              )}
              {activeTab === 'supply chain' && (
                <p>Our products are sourced directly from authorized manufacturers. Every batch undergoes rigorous third-party testing before being cleared for sale. We maintain strict chain-of-custody protocols to ensure product integrity.</p>
              )}
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
