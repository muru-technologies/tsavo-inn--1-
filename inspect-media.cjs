const fs = require('fs');

async function inspectHomeImages() {
  const res = await fetch("https://tsavoinn.co.ke/");
  const html = await res.text();
  const imgRegex = /https:\/\/tsavoinn\.co\.ke\/wp-content\/uploads\/[^\s"'\)<>]+/g;
  const matches = [...new Set(html.match(imgRegex) || [])];
  
  // Also fetch media library or sitemap if accessible
  const realMedia = matches.filter(url => 
    !url.includes('.css') && !url.includes('.js') && !url.includes('author-') && !url.includes('icon') && !url.includes('favicon')
  );
  console.log("Real media from home (" + realMedia.length + "):");
  realMedia.forEach(m => console.log(m));

  // Let's check sitemap
  try {
    const sitemapRes = await fetch("https://tsavoinn.co.ke/wp-sitemap.xml");
    const smText = await sitemapRes.text();
    console.log("\nSitemap sample:\n", smText.slice(0, 1000));
  } catch(e) {}
}

inspectHomeImages();
