import { useCart } from '../context/CartContext';
import { ShoppingBag, X, Plus, Minus, MessageCircle, Mail, Phone, User, MapPin, CreditCard, Truck, CheckCircle2 } from 'lucide-react';
import { useState, ChangeEvent } from 'react';

const PAYMENT_METHODS = [
  { id: 'apple_cash', name: 'Apple Cash', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Apple_Pay_logo.svg/512px-Apple_Pay_logo.svg.png' },
  { id: 'chime', name: 'Chime', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Chime_logo.svg/512px-Chime_logo.svg.png' },
  { id: 'crypto', name: 'Crypto (BTC/ETH/USDT)', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Bitcoin.svg/512px-Bitcoin.svg.png' }
];

const SHIPPING_OPTIONS = [
  { id: 'standard', name: 'Standard', price: 8, time: '3-5 Days' },
  { id: 'priority', name: 'Priority', price: 15, time: '2-3 Days' },
  { id: 'express', name: 'Express', price: 25, time: '1-2 Days' },
  { id: 'intl', name: 'International', price: 0, time: '7-14 Days (Quote)' }
];

export default function OrderBuilder() {
  const { items, updateQuantity, removeFromCart, totalItems, totalPrice } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<'cart' | 'info'>('cart');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });
  
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[0].id);
  const [shippingMethod, setShippingMethod] = useState(SHIPPING_OPTIONS[0].id);

  if (totalItems === 0) return null;

  const selectedShipping = SHIPPING_OPTIONS.find(s => s.id === shippingMethod);
  const finalTotal = totalPrice + (selectedShipping?.price || 0);

  const orderDetails = items.map(item => `${item.qty}x ${item.name} (${item.flavor}) - $${(item.price * item.qty).toFixed(2)}`).join('\n');
  const customerInfo = `
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Address: ${formData.address}
Payment: ${PAYMENT_METHODS.find(p => p.id === paymentMethod)?.name}
Shipping: ${selectedShipping?.name} ($${selectedShipping?.price})
`;
  
  const fullMessage = `New Order Request:\n\nITEMS:\n${orderDetails}\n\nCUSTOMER INFO:${customerInfo}\n\nTOTAL: $${finalTotal.toFixed(2)}`;
  const encodedMessage = encodeURIComponent(fullMessage);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleWhatsAppOrder = () => {
    if (!formData.name || !formData.email || !formData.phone || !formData.address) {
      alert('Please fill in all customer details before proceeding.');
      return;
    }
    
    window.open(`https://wa.me/18437320661?text=${encodedMessage}`, '_blank');
  };

  const handleEmailOrder = () => {
    if (!formData.name || !formData.email || !formData.phone || !formData.address) {
      alert('Please fill in all customer details before proceeding.');
      return;
    }
    
    const adminEmail = 'sales@boutiqswitchvapes.us';
    const subject = encodeURIComponent(`New Order from ${formData.name}`);
    window.location.href = `mailto:${adminEmail}?subject=${subject}&body=${encodedMessage}`;
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-primary-dark text-white p-4 rounded-full shadow-2xl hover:bg-primary transition-colors relative"
      >
        <ShoppingBag size={24} />
        <span className="absolute -top-2 -right-2 bg-accent text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
          {totalItems}
        </span>
      </button>

      {/* Order Panel */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 w-80 sm:w-96 bg-card rounded-2xl shadow-2xl border border-[#333] overflow-hidden flex flex-col max-h-[85vh]">
          <div className="bg-primary-dark text-white p-4 flex justify-between items-center">
            <h3 className="font-heading font-bold text-lg flex items-center gap-2">
              <ShoppingBag size={20} /> {step === 'cart' ? 'Your Order' : 'Checkout Details'}
            </h3>
            <button onClick={() => { setIsOpen(false); setStep('cart'); }} className="text-support/60 hover:text-white">
              <X size={20} />
            </button>
          </div>

          <div className="flex-grow overflow-y-auto p-4 space-y-6">
            {step === 'cart' ? (
              <>
                <div className="space-y-4">
                  {items.map(item => (
                    <div key={item.id} className="flex gap-4 border-b border-card-hover pb-4 last:border-0 last:pb-0">
                      <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg bg-primary" />
                      <div className="flex-grow">
                        <h4 className="font-bold text-sm text-white line-clamp-1">{item.name}</h4>
                        <p className="text-xs text-support mb-2">{item.flavor}</p>
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-white">${(item.price * item.qty).toFixed(2)}</span>
                          <div className="flex items-center gap-2 bg-card-hover rounded-lg p-1">
                            <button onClick={() => updateQuantity(item.id, item.qty - 1)} className="p-1 hover:bg-card rounded text-support">
                              <Minus size={14} />
                            </button>
                            <span className="text-sm font-medium w-4 text-center">{item.qty}</span>
                            <button onClick={() => updateQuantity(item.id, item.qty + 1)} className="p-1 hover:bg-card rounded text-support">
                              <Plus size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-4 pt-4 border-t border-[#333]">
                  <div>
                    <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                      <Truck size={16} className="text-accent" /> Shipping Method
                    </h4>
                    <div className="grid grid-cols-1 gap-2">
                      {SHIPPING_OPTIONS.map(opt => (
                        <button
                          key={opt.id}
                          onClick={() => setShippingMethod(opt.id)}
                          className={`flex justify-between items-center p-3 rounded-xl border text-sm transition-all ${
                            shippingMethod === opt.id 
                              ? 'border-accent bg-accent/10 text-white' 
                              : 'border-[#333] bg-primary/50 text-support hover:border-card-hover'
                          }`}
                        >
                          <div className="text-left">
                            <div className="font-bold">{opt.name}</div>
                            <div className="text-xs opacity-60">{opt.time}</div>
                          </div>
                          <div className="font-bold">{opt.price === 0 ? 'Quote' : `$${opt.price.toFixed(2)}`}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                      <CreditCard size={16} className="text-accent" /> Payment Method
                    </h4>
                    <div className="grid grid-cols-1 gap-2">
                      {PAYMENT_METHODS.map(opt => (
                        <div key={opt.id} className="space-y-1">
                          <button
                            onClick={() => setPaymentMethod(opt.id)}
                            className={`w-full p-3 rounded-xl border text-sm text-left transition-all flex items-center gap-3 ${
                              paymentMethod === opt.id 
                                ? 'border-accent bg-accent/10 text-white' 
                                : 'border-[#333] bg-primary/50 text-support hover:border-card-hover'
                            }`}
                          >
                            <div className="w-8 h-8 bg-white rounded-md flex items-center justify-center p-1 shrink-0">
                              <img src={opt.image} alt={opt.name} className="max-w-full max-h-full object-contain" />
                            </div>
                            <div className="font-bold">{opt.name}</div>
                          </button>
                          {paymentMethod === opt.id && (
                            <p className="text-[10px] text-support/60 px-1 leading-tight">
                              Once your order is placed, our {opt.name} payment details will be sent to your email or phone to complete your ordering process.
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-support uppercase mb-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-support/40" size={16} />
                    <input 
                      type="text" name="name" value={formData.name} onChange={handleInputChange}
                      className="w-full bg-primary border border-[#333] rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:border-accent outline-none"
                      placeholder="John Doe"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-support uppercase mb-1">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-support/40" size={16} />
                    <input 
                      type="email" name="email" value={formData.email} onChange={handleInputChange}
                      className="w-full bg-primary border border-[#333] rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:border-accent outline-none"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-support uppercase mb-1">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-support/40" size={16} />
                    <input 
                      type="tel" name="phone" value={formData.phone} onChange={handleInputChange}
                      className="w-full bg-primary border border-[#333] rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:border-accent outline-none"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-support uppercase mb-1">Delivery Address</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 text-support/40" size={16} />
                    <textarea 
                      name="address" value={formData.address} onChange={handleInputChange}
                      className="w-full bg-primary border border-[#333] rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:border-accent outline-none min-h-[80px]"
                      placeholder="Street, City, State, ZIP"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-primary border-t border-[#333]">
              <>
                <div className="flex justify-between items-center mb-4">
                  <div className="text-xs text-support">
                    <div>Subtotal: ${totalPrice.toFixed(2)}</div>
                    <div>Shipping: {selectedShipping?.price === 0 ? 'Calculated' : `$${selectedShipping?.price.toFixed(2)}`}</div>
                  </div>
                  <div className="text-right">
                    <span className="block text-xs text-support uppercase font-bold">Total</span>
                    <span className="font-bold text-xl text-white">${finalTotal.toFixed(2)}</span>
                  </div>
                </div>
                
                {step === 'cart' ? (
                  <>
                    {totalPrice < 100 && (
                      <div className="text-red-400 text-xs text-center mb-2 font-bold">
                        Minimum order amount is $100.00
                      </div>
                    )}
                    <button 
                      onClick={() => setStep('info')}
                      disabled={totalPrice < 100}
                      className={`w-full py-3 rounded-xl font-bold transition-colors ${
                        totalPrice < 100 
                          ? 'bg-[#333] text-support cursor-not-allowed' 
                          : 'bg-accent text-white hover:bg-accent-hover'
                      }`}
                    >
                      Continue to Details
                    </button>
                  </>
                ) : (
                  <div className="space-y-2">
                    <button 
                      onClick={handleEmailOrder}
                      className="w-full bg-accent text-white py-3 rounded-xl font-bold hover:bg-accent-hover transition-colors flex items-center justify-center gap-2"
                    >
                      <Mail size={20} /> Complete Order via Email
                    </button>
                    <div className="relative py-2">
                      <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-[#333]"></div></div>
                      <div className="relative flex justify-center text-xs uppercase"><span className="bg-primary px-2 text-support/40">Or</span></div>
                    </div>
                    <button 
                      onClick={handleWhatsAppOrder}
                      className="w-full bg-[#25D366] text-white py-3 rounded-xl font-bold hover:bg-[#20bd5a] transition-colors flex items-center justify-center gap-2"
                    >
                      <MessageCircle size={20} /> Complete Order via WhatsApp
                    </button>
                    <button 
                      onClick={() => setStep('cart')}
                      className="w-full text-support text-xs font-bold hover:text-white transition-colors pt-2"
                    >
                      Back to Cart
                    </button>
                  </div>
                )}
              </>
          </div>
        </div>
      )}
    </div>
  );
}
