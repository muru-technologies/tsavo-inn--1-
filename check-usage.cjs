const fs = require('fs');

async function checkElementorUsage() {
  const pages = [
    { name: "home", url: "https://tsavoinn.co.ke/" },
    { name: "rooms", url: "https://tsavoinn.co.ke/rooms/" },
    { name: "services", url: "https://tsavoinn.co.ke/our-services/" },
    { name: "about", url: "https://tsavoinn.co.ke/about-us/" },
    { name: "offers", url: "https://tsavoinn.co.ke/offers/" },
  ];

  for (const page of pages) {
    const res = await fetch(page.url);
    const html = await res.text();
    console.log(`\n=================== ${page.name.toUpperCase()} ===================`);

    // Match image tags with their alt and surrounding text/headings
    const imgMatches = [...html.matchAll(/<img[^>]*src=["\x27]([^"\x27]+)["\x27][^>]*alt=["\x27]([^"\x27]*)["\x27][^>]*>/gi)];
    for (const m of imgMatches) {
      if (m[1].includes('2026/06') || m[1].includes('tsavo')) {
        console.log(`IMG: ${m[1]} | ALT: "${m[2]}"`);
      }
    }

    // Also match background-image: url(...)
    const bgMatches = [...html.matchAll(/background-image:\s*url\(([^)]+)\)/gi)];
    for (const bg of bgMatches) {
      if (bg[1].includes('2026/06') || bg[1].includes('tsavo')) {
        console.log(`BG: ${bg[1]}`);
      }
    }
  }
}

checkElementorUsage();
