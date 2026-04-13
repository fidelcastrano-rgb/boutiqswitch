import { Helmet } from 'react-helmet-async';

export default function Privacy() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | Boutiq Switch</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className="bg-card min-h-screen py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-heading font-bold text-white mb-8">Privacy Policy</h1>
          
          <div className="prose prose-lg text-support max-w-none">
            <p>Last updated: {new Date().toLocaleDateString()}</p>
            
            <h2 className="text-2xl font-heading font-bold text-white mt-8 mb-4">1. Information We Collect</h2>
            <p>We collect information you provide directly to us when you place an order, contact customer support, or communicate with us via Email, Whatsapp and Text. This may include your name, shipping address, email address, and phone number.</p>

            <h2 className="text-2xl font-heading font-bold text-white mt-8 mb-4">2. How We Use Your Information</h2>
            <p>We use the information we collect to fulfill your orders, communicate with you about your orders, provide customer support, and send you important updates about our products or policies.</p>

            <h2 className="text-2xl font-heading font-bold text-white mt-8 mb-4">3. Information Sharing</h2>
            <p>We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties. This does not include trusted third parties who assist us in operating our website, conducting our business, or servicing you, so long as those parties agree to keep this information confidential.</p>

            <h2 className="text-2xl font-heading font-bold text-white mt-8 mb-4">4. Data Security</h2>
            <p>We implement a variety of security measures to maintain the safety of your personal information when you place an order or enter, submit, or access your personal information.</p>
          </div>
        </div>
      </div>
    </>
  );
}
