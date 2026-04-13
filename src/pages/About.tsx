import { Helmet } from 'react-helmet-async';
import { Shield, CheckCircle2, AlertTriangle, Search, XCircle } from 'lucide-react';

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Us & Verification | Boutiq Switch</title>
        <meta name="description" content="Learn about Boutiq Switch's commitment to quality, our verification process, and how to spot fake products." />
        <link rel="canonical" href="https://boutiqswitchvapes.us/about" />
      </Helmet>

      {/* Hero */}
      <section className="relative bg-primary-dark text-white py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none flex items-center justify-center">
          <span className="font-heading font-black text-[15vw] whitespace-nowrap">TRUST</span>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">Setting the Standard.</h1>
          <p className="text-xl text-support/60 max-w-2xl mx-auto">We believe in transparency, quality, and consumer safety above all else.</p>
        </div>
      </section>

      {/* Stats Row */}
      <section className="bg-accent text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold font-heading mb-2">100%</div>
              <div className="text-sm font-medium text-white/80 uppercase tracking-wider">Authentic</div>
            </div>
            <div>
              <div className="text-4xl font-bold font-heading mb-2">50k+</div>
              <div className="text-sm font-medium text-white/80 uppercase tracking-wider">Customers</div>
            </div>
            <div>
              <div className="text-4xl font-bold font-heading mb-2">24/7</div>
              <div className="text-sm font-medium text-white/80 uppercase tracking-wider">Support</div>
            </div>
            <div>
              <div className="text-4xl font-bold font-heading mb-2">50</div>
              <div className="text-sm font-medium text-white/80 uppercase tracking-wider">States Served</div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-heading font-bold text-white mb-6">Our Story</h2>
              <p className="text-support mb-6 text-lg">
                Boutiq Switch was founded with a simple mission: to provide a reliable, safe, and premium source for disposable devices in a market flooded with counterfeits.
              </p>
              <p className="text-support text-lg">
                We've built our reputation on strict quality control, direct manufacturer relationships, and an unwavering commitment to customer satisfaction. When you order from us, you're guaranteed authenticity.
              </p>
            </div>
            <div className="bg-primary p-8 rounded-3xl border border-card-hover">
              <div className="flex items-center gap-4 mb-6">
                <Shield className="text-accent w-10 h-10" />
                <h3 className="text-2xl font-heading font-bold text-white">Lab Data</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex justify-between items-center border-b border-[#333] pb-4">
                  <span className="text-support">Heavy Metals</span>
                  <span className="font-bold text-green-400">PASS</span>
                </li>
                <li className="flex justify-between items-center border-b border-[#333] pb-4">
                  <span className="text-support">Pesticides</span>
                  <span className="font-bold text-green-400">PASS</span>
                </li>
                <li className="flex justify-between items-center border-b border-[#333] pb-4">
                  <span className="text-support">Solvents</span>
                  <span className="font-bold text-green-400">PASS</span>
                </li>
                <li className="flex justify-between items-center pt-2">
                  <span className="text-support">Overall Purity</span>
                  <span className="font-bold text-white">99.9%</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Scam Warning Section */}
      <section className="py-24 bg-red-950/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-red-600 text-white p-6 rounded-2xl mb-12 flex items-center gap-4 shadow-lg">
            <AlertTriangle className="w-10 h-10 shrink-0" />
            <div>
              <h2 className="text-xl font-bold mb-1">WARNING: Counterfeit Products</h2>
              <p className="text-red-100">The market is currently flooded with fake Boutiq products. Protect your health by knowing what to look for.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="bg-card p-8 rounded-2xl shadow-sm border border-red-900/50">
              <XCircle className="text-red-500 w-10 h-10 mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Fake Websites</h3>
              <p className="text-support">Scammers create clone websites. Always verify you are on boutiqswitchvapes.us before ordering.</p>
            </div>
            <div className="bg-card p-8 rounded-2xl shadow-sm border border-red-900/50">
              <XCircle className="text-red-500 w-10 h-10 mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Social Media Scams</h3>
              <p className="text-support">Do not buy from random Telegram or Instagram accounts claiming to be wholesale distributors.</p>
            </div>
            <div className="bg-card p-8 rounded-2xl shadow-sm border border-red-900/50">
              <XCircle className="text-red-500 w-10 h-10 mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">"Too Good" Prices</h3>
              <p className="text-support">If the price is significantly lower than retail, it is 100% counterfeit. Don't risk your health to save a few dollars.</p>
            </div>
          </div>

          <div className="bg-card rounded-3xl overflow-hidden shadow-sm border border-[#333]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-primary">
                  <th className="p-6 font-bold text-white border-b">Feature</th>
                  <th className="p-6 font-bold text-red-400 border-b">Fake/Counterfeit</th>
                  <th className="p-6 font-bold text-green-400 border-b">Legitimate Boutiq</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-6 text-white font-medium">QR Code</td>
                  <td className="p-6 text-support">Missing or links to fake site</td>
                  <td className="p-6 text-support">Scans to official verification page</td>
                </tr>
                <tr className="border-b">
                  <td className="p-6 text-white font-medium">Packaging</td>
                  <td className="p-6 text-support">Flimsy, blurry text, typos</td>
                  <td className="p-6 text-support">High quality, embossed, crisp text</td>
                </tr>
                <tr>
                  <td className="p-6 text-white font-medium">Price</td>
                  <td className="p-6 text-support">Suspiciously cheap ($10-$15)</td>
                  <td className="p-6 text-support">Standard retail ($20+)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

    </>
  );
}
