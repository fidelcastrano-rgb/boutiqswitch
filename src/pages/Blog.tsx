import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight } from 'lucide-react';

export const POSTS = [
  { id: 'where-to-buy-boutiq-switch', title: 'Where to buy Boutiq Switch', category: 'Buying Guide', date: 'Oct 15, 2023', desc: 'A complete guide to finding authentic Boutiq Switch products and avoiding counterfeits.', image: '/images/where.webp' },
  { id: 'boutiq-switch-price-guide', title: 'Boutiq Switch Price Guide', category: 'Pricing', date: 'Oct 10, 2023', desc: 'How much should you pay for a real Boutiq Switch? We break down the retail pricing.', image: '/images/boutiq switch vape.jpeg' },
  { id: 'how-long-does-boutiq-take-to-work', title: 'How long does Boutiq take to work?', category: 'Usage', date: 'Oct 05, 2023', desc: 'Understanding the onset time and duration of our premium disposable devices.', image: '/images/bsd.webp' },
  { id: 'boutiq-vs-competitors', title: 'Boutiq Switch vs Competitors', category: 'Comparison', date: 'Sep 28, 2023', desc: 'Why Boutiq remains the most trusted name in the disposable market.', image: '/images/bouti.jpg' },
  { id: 'best-boutiq-flavors-2024', title: 'Best Boutiq Flavors 2024', category: 'Products', date: 'Sep 20, 2023', desc: 'Our top-rated and best-selling flavor profiles for the upcoming year.', image: '/images/images.jpg' },
  { id: 'when-will-boutiq-v6-be-available', title: 'When will Boutiq v6 be available?', category: 'News', date: 'Sep 15, 2023', desc: 'Everything we know about the next generation of Boutiq devices.', image: '/images/ghy.webp' },
];

export default function Blog() {
  return (
    <>
      <Helmet>
        <title>Research & Guides | Boutiq Switch</title>
        <meta name="description" content="Read our latest guides on how to use Boutiq Switch, where to buy authentic products, and industry news." />
        <link rel="canonical" href="https://boutiqswitchvapes.us/blog" />
      </Helmet>

      <div className="bg-primary min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">Research & Guides</h1>
            <p className="text-support text-lg">Everything you need to know about our products, safety, and the industry.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {POSTS.map((post) => (
              <Link key={post.id} to={`/blog/${post.id}`} className="bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-card-hover group flex flex-col">
                <div className="relative aspect-[3/2] overflow-hidden">
                  <div className="absolute top-4 left-4 z-10 bg-card/90 backdrop-blur text-white text-xs font-bold px-3 py-1 rounded-full">
                    {post.category}
                  </div>
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="text-sm text-support/80 mb-3">{post.date}</div>
                  <h2 className="text-xl font-heading font-bold text-white mb-3 group-hover:text-accent transition-colors line-clamp-2">{post.title}</h2>
                  <p className="text-support text-sm mb-6 line-clamp-3">{post.desc}</p>
                  <div className="mt-auto flex items-center gap-2 text-white font-bold text-sm">
                    Read Article <ArrowRight size={16} />
                  </div>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </div>
    </>
  );
}
