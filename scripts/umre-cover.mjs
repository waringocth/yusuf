// Use the image processor installed with Next.js and prepare both sizes before deployment.
import { createRequire } from 'node:module';


const require = createRequire(import.meta.url);
const nextRequire = createRequire(require.resolve('next/package.json'));
const source = 'public/kabe.png';
const sharp = nextRequire('sharp');
for (const [name, width, height] of [['mobile', 560, 672], ['wide', 1440, 650]]) {
  const result = await sharp(source).rotate().resize(width, height, { fit: 'cover', position: 'centre' })
    .webp({ quality: 55, effort: 5 }).toFile('public/umre-cover-' + name + '.webp');
  console.log('Umre cover', name, result.size, 'bytes');
}
