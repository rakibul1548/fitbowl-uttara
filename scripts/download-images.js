const fs = require('fs');
const path = require('path');
const https = require('https');

const dir = path.join(__dirname, '../public/images/food');
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

const images = {
  'chia-seed-bowl.jpg': 'https://images.unsplash.com/photo-1590301157890-4810ed352733?q=80&w=800&auto=format&fit=crop',
  'dates-muesli-bowl.jpg': 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?q=80&w=800&auto=format&fit=crop',
  'protein-balls.jpg': 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?q=80&w=800&auto=format&fit=crop',
  'chickpea-salad.jpg': 'https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=800&auto=format&fit=crop',
  'hero-bowl.jpg': 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1200&auto=format&fit=crop',
  'about-1.jpg': 'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?q=80&w=800&auto=format&fit=crop',
  'about-2.jpg': 'https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=800&auto=format&fit=crop',
  'about-3.jpg': 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=800&auto=format&fit=crop',
  'about-4.jpg': 'https://images.unsplash.com/photo-1505253758473-96b3015f21c9?q=80&w=800&auto=format&fit=crop',
  'insta-1.jpg': 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=600&auto=format&fit=crop',
  'insta-2.jpg': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=600&auto=format&fit=crop',
  'insta-3.jpg': 'https://images.unsplash.com/photo-1494859802809-d069c3b71a8a?q=80&w=600&auto=format&fit=crop',
  'insta-4.jpg': 'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?q=80&w=600&auto=format&fit=crop',
};

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (response) => {
      if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
        return download(response.headers.location, dest).then(resolve).catch(reject);
      }
      response.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

async function run() {
  console.log('Downloading local high-res food assets...');
  for (const [filename, url] of Object.entries(images)) {
    const dest = path.join(dir, filename);
    try {
      await download(url, dest);
      console.log(`✓ Saved ${filename}`);
    } catch (err) {
      console.warn(`! Failed to download ${filename}, keeping online URL`, err.message);
    }
  }
  console.log('All images processed.');
}

run();
