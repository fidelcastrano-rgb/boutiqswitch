import { useParams, Link, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, AlertTriangle, Lightbulb, MessageCircle } from 'lucide-react';
import { POSTS } from './Blog';

export default function BlogPost() {
  const { slug } = useParams();
  
  // Find post data based on slug
  const post = POSTS.find(p => p.id === slug);
  
  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const title = post.title;

  return (
    <>
      <Helmet>
        <title>{title} | Boutiq Switch Guides</title>
        <meta name="description" content={`Read our comprehensive guide on ${title}. Learn everything you need to know about Boutiq Switch products.`} />
        <link rel="canonical" href={`https://boutiqswitchvapes.us/blog/${slug}`} />
      </Helmet>

      <div className="bg-card min-h-screen py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <Link to="/blog" className="inline-flex items-center gap-2 text-support hover:text-white mb-8 transition-colors">
            <ArrowLeft size={20} /> Back to Research
          </Link>

          <div className="mb-8">
            <div className="inline-block bg-card-hover text-support text-xs font-bold px-3 py-1 rounded-full mb-4">
              Guide
            </div>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6 leading-tight">
              {title}
            </h1>
            <div className="flex items-center gap-4 text-sm text-support">
              <span>By Boutiq Research Team</span>
              <span>•</span>
              <span>Oct 15, 2023</span>
            </div>
          </div>

          <img 
            src={post.image} 
            alt={title} 
            className="w-full h-auto rounded-2xl mb-12 object-cover aspect-[2/1]"
            referrerPolicy="no-referrer"
          />

          <div className="prose prose-lg max-w-none text-support mb-16">
            <p className="lead text-xl text-white font-medium mb-8">
              When looking for authentic Boutiq products, it's crucial to understand the market landscape and how to protect yourself from counterfeit devices.
            </p>

            <h2 className="text-2xl font-heading font-bold text-white mt-12 mb-4">Understanding the Market</h2>
            <p>
              The popularity of Boutiq Switch has unfortunately led to a rise in counterfeit products. These fakes not only deliver a subpar experience but can also pose serious health risks due to untested materials and unknown ingredients.
            </p>

            <div className="my-8 border-l-4 border-red-500 bg-red-950/30 p-6 rounded-r-xl">
              <h4 className="font-bold text-red-400 flex items-center gap-2 mb-2">
                <AlertTriangle size={20} /> Warning Sign
              </h4>
              <p className="text-red-400 m-0">If you find a Boutiq device being sold for significantly less than $30, it is almost certainly a counterfeit. Do not compromise your safety for a discount.</p>
            </div>

            <h2 className="text-2xl font-heading font-bold text-white mt-12 mb-4">How to Verify Authenticity</h2>
            <p>
              Every genuine Boutiq product comes with a unique, scratch-off QR code on the packaging. Here is the step-by-step verification process:
            </p>
            <ol className="space-y-2 mt-4 mb-8 list-decimal list-inside">
              <li>Locate the silver scratch-off panel on the back of the box.</li>
              <li>Gently scratch to reveal the full QR code.</li>
              <li>Scan the code using your smartphone's camera.</li>
              <li>You will be directed to our official verification portal.</li>
            </ol>

            <div className="my-8 border-l-4 border-accent bg-accent/5 p-6 rounded-r-xl">
              <h4 className="font-bold text-white flex items-center gap-2 mb-2">
                <Lightbulb size={20} className="text-accent" /> Pro Tip
              </h4>
              <p className="text-support m-0">A genuine QR code can only be scanned a limited number of times. If the verification page says the code has been scanned hundreds of times, the product is fake.</p>
            </div>

            <h3 className="text-xl font-heading font-bold text-white mt-10 mb-4">Where to Buy Safely</h3>
            <p>
              The safest way to purchase authentic Boutiq products is directly through our official website. We offer secure ordering via Email, Whatsapp and Text, ensuring you get factory-direct products with full customer support.
            </p>
          </div>

          {/* CTA Box */}
          <div className="bg-primary-dark text-white rounded-3xl p-8 md:p-12 text-center mb-16">
            <h3 className="text-2xl font-heading font-bold mb-4">Ready to order authentic products?</h3>
            <p className="text-support/60 mb-8">Skip the uncertainty and order directly from the source.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/products" className="bg-card text-white px-8 py-4 rounded-full font-bold hover:bg-card-hover transition-colors">
                View Products
              </Link>
              <a 
                href="https://wa.me/18437320661"
                className="bg-[#25D366] text-white px-8 py-4 rounded-full font-bold hover:bg-[#20bd5a] transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle size={20} /> Email, Whatsapp and Text
              </a>
            </div>
          </div>

          {/* Related Posts */}
          <div className="border-t border-[#333] pt-12">
            <h3 className="text-2xl font-heading font-bold text-white mb-6">Related Articles</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <Link key={i} to={`/blog/related-post-${i}`} className="group">
                  <div className="rounded-xl overflow-hidden mb-3 aspect-[3/2]">
                    <img 
                      src={`https://picsum.photos/seed/related${i}/400/300`} 
                      alt="Related post" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <h4 className="font-bold text-white group-hover:text-accent transition-colors line-clamp-2">Understanding the new Boutiq verification system</h4>
                </Link>
              ))}
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
