const fs = require('fs');
const media = JSON.parse(fs.readFileSync('wp-media.json', 'utf8'));

// Filter to real hotel uploads from 2026/06 (which is when the real hotel photos were uploaded to WP)
const hotelImages = media.filter(m => m.source_url.includes('2026/06/'));

console.log("Found", hotelImages.length, "2026/06 photos:");
hotelImages.forEach(img => {
  console.log({
    id: img.id,
    title: img.title,
    url: img.source_url,
    dimensions: img.media_details
  });
});
