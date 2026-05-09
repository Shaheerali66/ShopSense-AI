const axios = require('axios');
const cheerio = require('cheerio');
async function test() {
  const res = await axios.get('https://www.ebay.com/sch/i.html?_nkw=iphone');
  const $ = cheerio.load(res.data);
  $('.s-item').slice(0, 3).each((i, el) => {
    const img = $(el).find('.s-item__image-img');
    console.log('Item ' + i);
    console.log('src:', img.attr('src'));
    console.log('data-src:', img.attr('data-src'));
  });
}
test();
