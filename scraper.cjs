const fs = require('fs');

async function inspect(url) {
  try {
    const res = await fetch(url);
    const html = await res.text();
    console.log("=== " + url + " ===");
    
    // Extract room cards or specific sections
    const cleanText = html.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
                          .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, "")
                          .replace(/<[^>]+>/g, " ")
                          .replace(/\s+/g, " ");
    console.log("TEXT SAMPLE:", cleanText.slice(0, 3000));
    
    // Images
    const imgRegex = /https:\/\/tsavoinn\.co\.ke\/wp-content\/uploads\/[^\s"'\)]+/g;
    const matches = html.match(imgRegex) || [];
    console.log("Unique uploads:", [...new Set(matches)]);
  } catch(err) {
    console.error("Error fetching", url, err);
  }
}

async function start() {
  await inspect("https://tsavoinn.co.ke/rooms/");
  await inspect("https://tsavoinn.co.ke/about-us/");
  await inspect("https://tsavoinn.co.ke/our-services/");
  await inspect("https://tsavoinn.co.ke/contact/");
}

start();
