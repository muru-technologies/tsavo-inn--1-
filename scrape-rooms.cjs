const fs = require('fs');

async function inspectRoom(slug) {
  const url = `https://tsavoinn.co.ke/room/${slug}/`;
  const res = await fetch(url);
  const html = await res.text();
  console.log(`\n================== ROOM: ${slug} ==================`);
  
  const imgRegex = /https:\/\/tsavoinn\.co\.ke\/wp-content\/uploads\/[^\s"'\)<>]+/g;
  const rawMatches = html.match(imgRegex) || [];
  const validImages = [...new Set(rawMatches)].filter(u => 
    !u.endsWith('.css') && !u.endsWith('.js') && !u.includes('favicon') && !u.includes('icon-') && !u.includes('author-img')
  );
  console.log("Images found (" + validImages.length + "):");
  validImages.forEach(img => console.log("  " + img));

  // Extract headings and paragraphs
  const titleMatch = html.match(/<h[12][^>]*>(.*?)<\/h[12]>/i);
  console.log("Title:", titleMatch ? titleMatch[1].replace(/<[^>]+>/g, '').trim() : '');

  const clean = html.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
                    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, "")
                    .replace(/<[^>]+>/g, "\n")
                    .split("\n")
                    .map(s => s.trim())
                    .filter(s => s.length > 0);
  
  console.log("Sample content lines:", clean.slice(0, 30));
}

async function main() {
  await inspectRoom("deluxe-family-rooms");
  await inspectRoom("exclusive-deluxe-rooms");
  await inspectRoom("double-suite-rooms");
  await inspectRoom("signature-suites-rooms");
}

main().catch(console.error);
