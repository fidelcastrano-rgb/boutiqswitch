import axios from 'axios';
import * as cheerio from 'cheerio';

async function test() {
  const res = await axios.get('https://www.boutiqswitchvape.store/product/acai-mintz-x-white-gummy-boutiq-switch-v3-2g-hybrid-disposable-vape-official-boutiq-switch/');
  const $ = cheerio.load(res.data);
  console.log($('.woocommerce-product-gallery__image img').first().parent().html());
}

test();
