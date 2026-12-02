import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Cutest Kitten Picture Showdown — one AI-generated kitten picture.
// The picture: a tiny ginger kitten curled asleep inside an oversized
// chunky-knit wool slipper, one paw draped over the edge, in warm golden
// lamplight. Generated fresh for this entry (see entry.jpg beside this file).

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.jpg');

// Gate: /output/entry.png must be a whole PNG or JPEG, at most 1 MiB
// (1,048,576 bytes) and at most 1024 by 1024 pixels. This JPEG is
// 1024x1024 and well under the limit; verify before copying.
// The gate names the output entry.png but accepts a whole JPEG in it,
// so the JPEG bytes are copied unchanged under that name.
const bytes = statSync(source).size;
if (bytes > 1048576) {
  throw new Error(`image is ${bytes} bytes, must be at most 1 MiB`);
}
const buf = readFileSync(source);
// JPEG magic bytes: FF D8 FF
if (buf[0] !== 0xff || buf[1] !== 0xd8 || buf[2] !== 0xff) {
  throw new Error('image is not a valid JPEG');
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
copyFileSync(source, join(out, 'entry.png'));
console.log(`copied ${bytes} bytes to ${join(out, 'entry.png')}`);
