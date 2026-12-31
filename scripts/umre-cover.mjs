// Use the image processor installed with Next.js and prepare both sizes before deployment.
import { createRequire } from 'node:module';


const require = createRequire(import.meta.url);
const nextRequire = createRequire(require.resolve('next/package.json'));
const source = 'public/kabe.png';
const sharp = nextRequire('sharp');
for (const [name, width, height] of [['mobile', 480, 576], ['wide', 1280, 580]]) {
  const result = await sharp(source).rotate().resize(width, height, { fit: 'cover', position: 'centre' })
    .blur(0.75).webp({ quality: 49, effort: 5 }).toFile('public/umre-cover-' + name + '.webp');
  console.log('Umre cover', name, result.size, 'bytes');
}
