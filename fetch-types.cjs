const fs = require('fs');

async function fetchTypesAndPosts() {
  const endpoints = [
    "https://tsavoinn.co.ke/wp-json/wp/v2/types",
    "https://tsavoinn.co.ke/wp-json/wp/v2/pages?per_page=50",
    "https://tsavoinn.co.ke/wp-json/wp/v2/posts?per_page=50",
  ];
  
  for (const ep of endpoints) {
    try {
      const res = await fetch(ep);
      const data = await res.json();
      console.log(`Endpoint ${ep} returned ${Array.isArray(data) ? data.length + " items" : Object.keys(data).join(", ")}`);
      if (ep.includes("pages")) {
        console.log("Pages:", data.map(p => ({ id: p.id, slug: p.slug, title: p.title?.rendered })));
      }
      if (ep.includes("types")) {
        console.log("Post types:", Object.keys(data));
      }
    } catch(e) {
      console.error("Error on", ep, e.message);
    }
  }

  // Also try custom post types if exists like /wp-json/wp/v2/room or /wp-json/wp/v2/services
  for (const cpt of ["room", "rooms", "service", "services", "offer", "offers"]) {
    try {
      const res = await fetch(`https://tsavoinn.co.ke/wp-json/wp/v2/${cpt}`);
      if (res.ok) {
        const data = await res.json();
        console.log(`Custom type /${cpt}: found ${data.length} items`);
        fs.writeFileSync(`wp-${cpt}.json`, JSON.stringify(data, null, 2));
      }
    } catch(e) {}
  }
}

fetchTypesAndPosts();
