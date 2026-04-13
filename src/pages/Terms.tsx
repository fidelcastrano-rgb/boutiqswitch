import { Helmet } from 'react-helmet-async';

export default function Terms() {
  return (
    <>
      <Helmet>
        <title>Terms of Use | Boutiq Switch</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className="bg-card min-h-screen py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-heading font-bold text-white mb-8">Terms of Use</h1>
          
          <div className="prose prose-lg text-support max-w-none">
            <p>Last updated: {new Date().toLocaleDateString()}</p>
            
            <h2 className="text-2xl font-heading font-bold text-white mt-8 mb-4">1. Age Restriction</h2>
            <p>You must be at least 21 years of age to purchase products from this website. By using this website, you represent that you are at least 21 years old. We reserve the right to request age verification before fulfilling any orders.</p>

            <h2 className="text-2xl font-heading font-bold text-white mt-8 mb-4">2. Product Use</h2>
            <p>Our products contain nicotine, a highly addictive chemical. Products are intended for use by adult smokers only. Keep out of reach of children and pets. Do not use if pregnant or nursing.</p>

            <h2 className="text-2xl font-heading font-bold text-white mt-8 mb-4">3. Ordering and Payment</h2>
            <p>All orders are subject to acceptance and availability. We reserve the right to refuse service to anyone for any reason at any time. Prices for our products are subject to change without notice.</p>

            <h2 className="text-2xl font-heading font-bold text-white mt-8 mb-4">4. Shipping and Returns</h2>
            <p>Due to the nature of our products, all sales are final. We do not accept returns or exchanges unless the product is defective upon arrival. Any claims for defective products must be made within 48 hours of delivery.</p>
          </div>
        </div>
      </div>
    </>
  );
}
