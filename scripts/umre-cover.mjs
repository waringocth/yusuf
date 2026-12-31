// Use the image processor installed with Next.js and prepare both sizes before deployment.
import { readFile } from 'node:fs/promises';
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


// Render the website's contact panel over the printed contact area.
// Use vector numerals so the output is independent of server fonts.
const { phone } = JSON.parse(await readFile('src/data/contact.json', 'utf8'));
const glyphs = [
  'M6 0 Q0 0 0 7 V13 Q0 20 6 20 Q12 20 12 13 V7 Q12 0 6 0Z',
  'M1 5 L7 0 V20 M2 20 H12',
  'M0 5 C1 -3 14 -1 12 6 Q12 9 0 20 H13',
  'M0 3 C5 -3 15 0 11 7 Q10 10 5 10 C17 9 13 25 0 18',
  'M10 20 V0 L0 14 H13',
  'M12 0 H1 L0 10 C15 3 16 25 0 19',
  'M11 1 Q0 -4 0 13 C0 23 13 22 12 13 C12 5 2 6 0 13',
  'M0 0 H12 L4 20',
  'M6 10 C-2 10 -2 0 6 0 C14 0 14 10 6 10 C-2 10 -2 20 6 20 C14 20 14 10 6 10',
  'M1 19 Q12 24 12 7 C12 -3 -1 -2 0 7 C0 15 10 14 12 7',
];
let cursor = 0;
let number = '';
for (const digit of phone) {
  if (digit === ' ') { cursor += 9; continue; }
  number += '<path transform="translate(' + cursor + ' 0)" d="' + glyphs[Number(digit)] + '"/>';
  cursor += 18;
}
for (const [name, left, top, width, height, bg, fg] of [
  ['ramazan', 110, 1266, 275, 96, '#fffcf7', '#081d31'],
  ['sevval', 106, 1437, 616, 53, '#041d29', '#ffffff'],
]) {
  const panel = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <rect width="100%" height="100%" fill="${bg}"/>
    <svg x="0" y="0" width="100%" height="100%" viewBox="-5 -5 ${cursor+4} 30">
      <g fill="none" stroke="${fg}" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round">${number}</g>
    </svg>
  </svg>`);
  await sharp('public/' + name + '.webp')
    .composite([{ input: panel, left, top }])
    .webp({ quality: 94, effort: 5 }).toFile('public/' + name + '-2027.webp');
}
