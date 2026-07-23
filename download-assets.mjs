import fs from 'fs/promises';
import path from 'path';
import { Readable } from 'stream';
import { finished } from 'stream/promises';

const images = [
  { url: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=1600&auto=format&fit=crop', name: 'hero.jpg' },
  { url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop', name: 'about.jpg' },
  { url: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=800&auto=format&fit=crop', name: 'blog-1.jpg' },
  { url: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=800&auto=format&fit=crop', name: 'blog-2.jpg' },
  { url: 'https://images.unsplash.com/photo-1629814696209-4f4faf2ab874?q=80&w=800&auto=format&fit=crop', name: 'blog-3.jpg' },
  { url: 'https://images.unsplash.com/photo-1473186578172-c141e6798cf4?q=80&w=800&auto=format&fit=crop', name: 'blog-4.jpg' },
  { url: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=800&auto=format&fit=crop', name: 'blog-5.jpg' },
  { url: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=800&auto=format&fit=crop', name: 'blog-6.jpg' },
  { url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop', name: 'blog-7.jpg' },
];

async function downloadImages() {
  const dir = path.join(process.cwd(), 'public', 'images');
  await fs.mkdir(dir, { recursive: true });

  for (const img of images) {
    console.log(`Downloading ${img.name}...`);
    const res = await fetch(img.url);
    if (!res.ok) throw new Error(`Failed to fetch ${img.url}: ${res.statusText}`);
    
    const dest = path.join(dir, img.name);
    const fileStream = await fs.open(dest, 'w');
    const writeStream = fileStream.createWriteStream();
    await finished(Readable.fromWeb(res.body).pipe(writeStream));
    console.log(`Saved ${img.name}`);
  }
}

downloadImages().catch(console.error);
