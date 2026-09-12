const fs = require('fs');
const media = JSON.parse(fs.readFileSync('wp-media.json', 'utf8'));

console.log("=== ALL MEDIA FILES FROM TSAVO INN ===");
media.forEach(m => {
  console.log(`[${m.id}] ${m.title} -> ${m.source_url}`);
});
