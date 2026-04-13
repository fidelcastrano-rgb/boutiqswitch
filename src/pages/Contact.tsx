import { Helmet } from 'react-helmet-async';
import { MessageCircle, Mail, MapPin, Clock, AlertTriangle, ShieldCheck } from 'lucide-react';

export default function Contact() {
  return (
    <>
      <Helmet>
        <title>Contact Us | Boutiq Switch</title>
        <meta name="description" content="Contact Boutiq Switch support. Email, Whatsapp and Text, email us, or learn about our shipping policies." />
        <link rel="canonical" href="https://boutiqswitchvapes.us/contact" />
      </Helmet>

      <div className="bg-primary min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">Get in Touch</h1>
            <p className="text-support text-lg">We're here to help. Choose the fastest way to reach our team below.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Column: Contact Methods */}
            <div className="space-y-8">
              
              {/* Whatsapp Card */}
              <div className="bg-card rounded-3xl p-8 border-2 border-[#25D366] shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-[#25D366] text-white text-xs font-bold px-4 py-1 rounded-bl-xl">
                  Fastest Response
                </div>
                <div className="flex items-start gap-6">
                  <div className="bg-[#25D366]/10 p-4 rounded-2xl shrink-0">
                    <MessageCircle className="text-[#25D366] w-8 h-8" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-2">Sales & Support</h2>
                    <p className="text-support mb-6">Connect directly with our team for orders, wholesale inquiries, or support via Email, Whatsapp and Text.</p>
                    <a 
                      href="https://wa.me/18437320661"
                      className="inline-flex bg-[#25D366] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#20bd5a] transition-colors items-center gap-2"
                    >
                      Chat Now: +1 (843) 732-0661
                    </a>
                    
                    <div className="mt-6 pt-6 border-t border-card-hover">
                      <h4 className="text-sm font-bold text-white mb-3">Average Response Times</h4>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-support block">Mon - Fri</span>
                          <span className="font-medium text-white">&lt; 15 minutes</span>
                        </div>
                        <div>
                          <span className="text-support block">Weekends</span>
                          <span className="font-medium text-white">&lt; 1 hour</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Email Card */}
              <div className="bg-card rounded-3xl p-8 border border-[#333] shadow-sm">
                <div className="flex items-start gap-6">
                  <div className="bg-primary-dark/10 p-4 rounded-2xl shrink-0">
                    <Mail className="text-white w-8 h-8" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-2">Email Us</h2>
                    <p className="text-support mb-6">For general inquiries, partnerships, or detailed support requests.</p>
                    <a 
                      href="mailto:sales@boutiqswitchvapes.us"
                      className="inline-flex bg-card text-white border-2 border-[#333] px-6 py-3 rounded-xl font-bold hover:border-primary-dark transition-colors"
                    >
                      sales@boutiqswitchvapes.us
                    </a>
                  </div>
                </div>
              </div>

              {/* Order Flow */}
              <div className="bg-primary-dark text-white rounded-3xl p-8">
                <h3 className="text-xl font-bold mb-6">How to Order</h3>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="bg-accent text-white w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0">1</div>
                    <div>
                      <h4 className="font-bold mb-1">Select Products</h4>
                      <p className="text-sm text-support/60">Browse our shop and note what you want.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="bg-accent text-white w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0">2</div>
                    <div>
                      <h4 className="font-bold mb-1">Message Us</h4>
                      <p className="text-sm text-support/60">Use our order builder or contact us via Email, Whatsapp and Text.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="bg-accent text-white w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0">3</div>
                    <div>
                      <h4 className="font-bold mb-1">Confirm & Pay</h4>
                      <p className="text-sm text-support/60">We'll confirm stock and send secure payment details.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="bg-accent text-white w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0">4</div>
                    <div>
                      <h4 className="font-bold mb-1">Receive Tracking</h4>
                      <p className="text-sm text-support/60">Your order ships within 24 hours.</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Info */}
            <div className="space-y-8">
              
              {/* Location Banner */}
              <div className="bg-white/5 border-l-4 border-primary-dark p-6 rounded-r-2xl">
                <div className="flex items-center gap-3 mb-2">
                  <MapPin className="text-white" />
                  <h3 className="font-bold text-white">Our Locations</h3>
                </div>
                <p className="text-support text-sm">We operate both online and also have a physical location: <strong>1423 Abbot Kinney Blvd, Los Angeles, California 90291, US</strong>.</p>
              </div>

              {/* Safety Rules */}
              <div className="bg-card rounded-3xl p-8 border border-[#333] shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <ShieldCheck className="text-white w-6 h-6" />
                  <h3 className="text-xl font-bold text-white">Purchasing Rules</h3>
                </div>
                <ul className="space-y-3 text-support">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0"></div>
                    Must be 21+ years of age to purchase.
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0"></div>
                    ID verification required for first-time buyers.
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0"></div>
                    We reserve the right to refuse service.
                  </li>
                </ul>
              </div>

              {/* Shipping Table */}
              <div className="bg-card rounded-3xl p-8 border border-[#333] shadow-sm">
                <h3 className="text-xl font-bold text-white mb-6">Shipping Rates</h3>
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#333]">
                      <th className="pb-3 font-medium text-support">Method</th>
                      <th className="pb-3 font-medium text-support">Time</th>
                      <th className="pb-3 font-medium text-support text-right">Cost</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr>
                      <td className="py-4 font-medium text-white">Standard</td>
                      <td className="py-4 text-support">3-5 Business Days</td>
                      <td className="py-4 text-white text-right">$8.00</td>
                    </tr>
                    <tr>
                      <td className="py-4 font-medium text-white">Priority</td>
                      <td className="py-4 text-support">2-3 Business Days</td>
                      <td className="py-4 text-white text-right">$15.00</td>
                    </tr>
                    <tr>
                      <td className="py-4 font-medium text-white">Express</td>
                      <td className="py-4 text-support">1-2 Business Days</td>
                      <td className="py-4 text-white text-right">$25.00</td>
                    </tr>
                    <tr>
                      <td className="py-4 font-medium text-white">International</td>
                      <td className="py-4 text-support">7-14 Business Days</td>
                      <td className="py-4 text-white text-right">Calculated at checkout</td>
                    </tr>
                    <tr>
                      <td className="py-4 font-medium text-accent">Orders over $150</td>
                      <td className="py-4 text-support">Standard Shipping</td>
                      <td className="py-4 font-bold text-green-400 text-right">FREE</td>
                    </tr>
                  </tbody>
                </table>
              </div>

            </div>
          </div>

        </div>
      </div>
    </>
  );
}
