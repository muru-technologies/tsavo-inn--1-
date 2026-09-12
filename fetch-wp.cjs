async function fetchWpJson() {
  try {
    const res = await fetch("https://tsavoinn.co.ke/wp-json/wp/v2/media?per_page=100");
    if (res.ok) {
      const media = await res.json();
      console.log("Found WP Media items:", media.length);
      const items = media.map(m => ({
        id: m.id,
        title: m.title?.rendered,
        source_url: m.source_url,
        alt: m.alt_text,
        caption: m.caption?.rendered,
        media_details: {
          width: m.media_details?.width,
          height: m.media_details?.height,
        }
      }));
      require('fs').writeFileSync('wp-media.json', JSON.stringify(items, null, 2));
      console.log("Saved wp-media.json with", items.length, "media files");
      items.slice(0, 20).forEach(i => console.log(i.id, i.title, i.source_url));
    } else {
      console.log("Media response status:", res.status);
    }
  } catch(e) {
    console.error("Error fetching media json", e);
  }
}

fetchWpJson();
