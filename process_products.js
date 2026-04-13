import fs from 'fs';
import path from 'path';

function generateDescription(p) {
  return `
<h2>Features</h2>
<ul>
  <li>Premium authentic Boutiq Switch Vape device</li>
  <li>High puff disposable designed for long-lasting use</li>
  <li>Rechargeable vape battery for maximum efficiency</li>
  <li>Lab-tested and verified for quality and safety</li>
</ul>
<h2>Flavor Profile</h2>
<p>Experience the rich and authentic taste of ${p.name}. Our premium vape flavors are crafted using high-quality ingredients to deliver a smooth and satisfying draw every time.</p>
<h2>Specifications</h2>
<ul>
  <li>Type: Disposable Vape USA</li>
  <li>Category: ${p.categories.join(', ')}</li>
  <li>Authenticity: 100% Verified with QR Code</li>
</ul>
<h2>Why Choose Boutiq Switch Vape</h2>
<p>Boutiq Switch is the most trusted disposable vape supplier in the USA. When you buy the ${p.name}, you are guaranteed a premium, rechargeable, and high puff disposable device that sets the standard in the industry.</p>
  `.trim();
}

async function processProducts() {
  const dataPath = path.join(process.cwd(), 'src', 'data', 'products.json');
  const products = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

  for (let i = 0; i < products.length; i++) {
    const p = products[i];
    
    // Clean name
    let cleanName = p.name.replace('– Official Boutiq Switch', '').trim();
    if (!cleanName.startsWith('Boutiq Switch Vape') && !cleanName.startsWith('Boutiq Snack Pack')) {
      const flavorMatch = cleanName.match(/(.*?) Boutiq/);
      if (flavorMatch) {
        cleanName = `Boutiq Switch Vape - ${flavorMatch[1].trim()}`;
      }
    }
    p.name = cleanName;
    
    // Clean price
    let cleanPrice = p.price;
    const priceMatch = p.price.match(/Current price is: (\$[0-9.]+)/);
    if (priceMatch) {
      cleanPrice = priceMatch[1];
    } else {
      const simplePrice = p.price.match(/^\$[0-9.]+/);
      if (simplePrice) {
        cleanPrice = simplePrice[0];
      }
    }
    p.price = cleanPrice;

    p.seoDesc = generateDescription(p);
    p.seoTitle = `${p.name} | Buy Online USA`.substring(0, 60);
    p.seoMetaDesc = `Buy ${p.name}. Premium disposable vape USA. High puff disposable with amazing vape flavors. Order authentic Boutiq Switch Vape today.`.substring(0, 160);
    p.seoKeywords = "Boutiq Switch Vape, disposable vape USA, rechargeable vape, high puff disposable, vape flavors, " + p.name;
  }

  fs.writeFileSync(dataPath, JSON.stringify(products, null, 2));
  console.log('Processing complete.');
}

processProducts();
