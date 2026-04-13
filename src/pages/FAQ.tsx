import { Helmet } from 'react-helmet-async';
import { Search, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

const FAQS = [
  {
    category: 'Buying & Ordering',
    questions: [
      { q: 'How do I place an order?', a: 'You can place an order directly through our website by clicking the "Email, Whatsapp and Text" button on any product page. This will connect you with our sales team who will process your order securely.' },
      { q: 'Do you offer wholesale pricing?', a: 'Yes, we offer wholesale pricing for bulk orders. Please contact our sales team via Email, Whatsapp and Text for our current wholesale tier list.' },
      { q: 'What payment methods do you accept?', a: 'We accept Apple Cash, Chime, and major Cryptocurrencies (BTC, ETH, USDT). Payment details are provided securely during the checkout process via Email, Whatsapp and Text.' }
    ]
  },
  {
    category: 'Shipping & Delivery',
    questions: [
      { q: 'How long does shipping take?', a: 'Standard shipping takes 3-5 business days. Expedited shipping (1-2 days) is available for an additional fee.' },
      { q: 'Do you ship internationally?', a: 'Yes, we ship worldwide. International shipping rates are calculated at checkout based on your location and order size.' },
      { q: 'Will I receive a tracking number?', a: 'Yes, tracking information is automatically sent to your email and Email, Whatsapp and Text once your order has been processed and shipped.' }
    ]
  },
  {
    category: 'Quality & Verification',
    questions: [
      { q: 'How do I know my product is authentic?', a: 'Every Boutiq product comes with a unique scratch-off QR code. Scan this code with your phone camera to verify authenticity on the official manufacturer database.' },
      { q: 'Are lab results available?', a: 'Yes, Certificates of Analysis (COAs) are available for all our products. You can view them by scanning the QR code on your product or requesting them from our support team.' }
    ]
  }
];

export default function FAQ() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState(FAQS[0].category);
  const [openQ, setOpenQ] = useState<string | null>(null);

  const filteredFaqs = FAQS.map(category => ({
    ...category,
    questions: category.questions.filter(q => 
      q.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
      q.a.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  const displayFaqs = searchQuery ? filteredFaqs : FAQS.filter(c => c.category === activeCategory);

  return (
    <>
      <Helmet>
        <title>FAQs | Boutiq Switch</title>
        <meta name="description" content="Frequently asked questions about ordering, shipping, and verifying Boutiq Switch products." />
        <link rel="canonical" href="https://boutiqswitchvapes.us/faq" />
      </Helmet>

      <div className="bg-primary min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">How can we help?</h1>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-support/80" size={20} />
              <input 
                type="text" 
                placeholder="Search for answers..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-[#333] focus:border-primary-dark focus:ring-2 focus:ring-primary-dark/20 outline-none transition-all text-lg"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Sidebar */}
            {!searchQuery && (
              <div className="lg:col-span-1">
                <div className="sticky top-24 bg-card rounded-2xl p-4 shadow-sm border border-card-hover">
                  <h3 className="font-bold text-white mb-4 px-4">Categories</h3>
                  <nav className="space-y-1">
                    {FAQS.map(cat => (
                      <button
                        key={cat.category}
                        onClick={() => setActiveCategory(cat.category)}
                        className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-colors ${
                          activeCategory === cat.category 
                            ? 'bg-primary-dark text-white' 
                            : 'text-support hover:bg-primary'
                        }`}
                      >
                        {cat.category}
                      </button>
                    ))}
                  </nav>
                </div>
              </div>
            )}

            {/* Content */}
            <div className={searchQuery ? 'lg:col-span-4 max-w-3xl mx-auto w-full' : 'lg:col-span-3'}>
              {displayFaqs.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-support text-lg">No results found for "{searchQuery}"</p>
                </div>
              ) : (
                <div className="space-y-8">
                  {displayFaqs.map(category => (
                    <div key={category.category}>
                      {searchQuery && <h2 className="text-2xl font-heading font-bold text-white mb-6">{category.category}</h2>}
                      <div className="space-y-4">
                        {category.questions.map((faq, idx) => (
                          <div key={idx} className="bg-card rounded-2xl border border-[#333] overflow-hidden">
                            <button
                              onClick={() => setOpenQ(openQ === faq.q ? null : faq.q)}
                              className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                            >
                              <span className="font-bold text-white pr-8">{faq.q}</span>
                              {openQ === faq.q ? (
                                <ChevronUp className="text-accent shrink-0" size={20} />
                              ) : (
                                <ChevronDown className="text-support/80 shrink-0" size={20} />
                              )}
                            </button>
                            {openQ === faq.q && (
                              <div className="px-6 pb-5 text-support border-t border-card-hover pt-4">
                                {faq.a}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="mt-24 bg-primary-dark text-white rounded-3xl p-12 text-center">
            <h2 className="text-3xl font-heading font-bold mb-4">Still have questions?</h2>
            <p className="text-support/60 mb-8 max-w-2xl mx-auto">Our support team is available 24/7 to assist you with any questions or concerns.</p>
            <a 
              href="https://wa.me/18437320661"
              className="inline-block bg-accent text-white px-8 py-4 rounded-full font-bold hover:bg-accent-hover transition-colors"
            >
              Contact Support
            </a>
          </div>

        </div>
      </div>
    </>
  );
}
