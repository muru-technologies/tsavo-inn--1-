const fs = require('fs');
const path = require('path');

const publicImagesDir = path.join(process.cwd(), 'public', 'images');
if (!fs.existsSync(publicImagesDir)) {
  fs.mkdirSync(publicImagesDir, { recursive: true });
}

const imagesToDownload = [
  { name: 'logo.png', url: 'https://tsavoinn.co.ke/wp-content/uploads/2026/06/TsavoInn-Logo-final-by-Muru-1.png' },
  { name: 'hero-aerial.jpg', url: 'https://tsavoinn.co.ke/wp-content/uploads/2026/06/DJI_0856.jpg' },
  { name: 'pool-main.jpg', url: 'https://tsavoinn.co.ke/wp-content/uploads/2026/06/DJI_0883.jpg' },
  { name: 'pool-aerial.jpg', url: 'https://tsavoinn.co.ke/wp-content/uploads/2026/06/DJI_0880.jpg' },
  { name: 'conference.jpg', url: 'https://tsavoinn.co.ke/wp-content/uploads/2026/06/DJI_0928.jpg' },
  { name: 'restaurant-dining.jpg', url: 'https://tsavoinn.co.ke/wp-content/uploads/2026/06/DJI_0940.jpg' },
  { name: 'terrace-veranda.jpg', url: 'https://tsavoinn.co.ke/wp-content/uploads/2026/06/DJI_0921.jpg' },
  { name: 'gardens-driveway.jpg', url: 'https://tsavoinn.co.ke/wp-content/uploads/2026/06/DJI_0859.jpg' },
  { name: 'hotel-cottages.jpg', url: 'https://tsavoinn.co.ke/wp-content/uploads/2026/06/DJI_0891.jpg' },
  { name: 'hotel-grounds.jpg', url: 'https://tsavoinn.co.ke/wp-content/uploads/2026/06/DJI_0919.jpg' },
  { name: 'reception-property.jpg', url: 'https://tsavoinn.co.ke/wp-content/uploads/2026/06/tsavo-inn.jpg' },
  // Rooms
  { name: 'room-deluxe-family.webp', url: 'https://tsavoinn.co.ke/wp-content/uploads/2026/06/unnamed-9.webp' },
  { name: 'room-exclusive-deluxe.webp', url: 'https://tsavoinn.co.ke/wp-content/uploads/2026/06/unnamed-2.webp' },
  { name: 'room-double-suite.webp', url: 'https://tsavoinn.co.ke/wp-content/uploads/2026/06/unnamed-8.webp' },
  { name: 'room-signature-suite.webp', url: 'https://tsavoinn.co.ke/wp-content/uploads/2026/06/unnamed-3.webp' },
  { name: 'room-cottage-bed.webp', url: 'https://tsavoinn.co.ke/wp-content/uploads/2026/06/unnamed-7.webp' },
  { name: 'room-suite-interior.webp', url: 'https://tsavoinn.co.ke/wp-content/uploads/2026/06/unnamed-6.webp' },
  { name: 'room-interior-detail.webp', url: 'https://tsavoinn.co.ke/wp-content/uploads/2026/06/unnamed.webp' },
];

async function download() {
  console.log("Downloading real Tsavo Inn assets into /public/images/...");
  for (const item of imagesToDownload) {
    const dest = path.join(publicImagesDir, item.name);
    try {
      const res = await fetch(item.url);
      if (res.ok) {
        const buffer = await res.arrayBuffer();
        fs.writeFileSync(dest, Buffer.from(buffer));
        console.log(`✓ Saved ${item.name} (${buffer.byteLength} bytes)`);
      } else {
        console.warn(`Failed downloading ${item.url}: status ${res.status}`);
      }
    } catch(err) {
      console.error(`Error downloading ${item.name}:`, err.message);
    }
  }
  console.log("Asset sync completed!");
}

download();
