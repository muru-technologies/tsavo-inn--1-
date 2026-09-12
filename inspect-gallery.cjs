const fs = require('fs');

async function inspectPage(slug) {
  try {
    const res = await fetch(`https://tsavoinn.co.ke/${slug}/`);
    const html = await res.text();
    console.log(`\n================== PAGE: ${slug} ==================`);
    const imgRegex = /https:\/\/tsavoinn\.co\.ke\/wp-content\/uploads\/2026\/06\/[^\s"'\)<>]+/g;
    const matches = [...new Set(html.match(imgRegex) || [])];
    console.log("Images on page (" + matches.length + "):");
    matches.forEach(m => console.log("  " + m));

    // Also look for gallery titles or captions
    const titles = [...html.matchAll(/<h[2-4][^>]*>(.*?)<\/h[2-4]>/g)].map(m => m[1].replace(/<[^>]+>/g, '').trim());
    console.log("Headings:", titles);
  } catch(e) {
    console.error(e);
  }
}

async function run() {
  await inspectPage("our-gallery");
  await inspectPage("about-us");
  await inspectPage("our-services");
  await inspectPage("offers");
}
run();
