// Minimalist paper quote-pad icon with subtle vermilion seal.
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function u32(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}
function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([u32(data.length), input, u32(crc32(input))]);
}

mkdirSync('icons', { recursive: true });

for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  const bg = 0x355446;      // calm Muji slate-green
  const paper = 0xfbfaf6;   // warm ivory paper
  const spine = 0x8c7a65;   // kraft binding top
  const line = 0xc8c1b4;    // ruled lines
  const seal = 0xa84232;    // vermilion stamp dot

  const px0 = Math.round(n * 0.22);
  const px1 = Math.round(n * 0.78);
  const py0 = Math.round(n * 0.16);
  const py1 = Math.round(n * 0.84);
  const spineEnd = Math.round(n * 0.25);

  const lStart = Math.round(n * 0.30);
  const lEnd = Math.round(n * 0.70);
  const lShortEnd = Math.round(n * 0.56);
  const lineYs = [0.38, 0.49, 0.60].map(r => Math.round(n * r));
  const lineThick = Math.max(2, Math.round(n * 0.032));

  const sealCx = n * 0.63;
  const sealCy = n * 0.72;
  const sealR = n * 0.068;

  for (let y = 0; y < n; y++) {
    const rowOffset = y * (n * 3 + 1);
    data[rowOffset] = 0;
    for (let x = 0; x < n; x++) {
      let color = bg;
      if (x >= px0 && x <= px1 && y >= py0 && y <= py1) {
        if (y < spineEnd) {
          color = spine;
        } else {
          color = paper;
          // Subtle horizontal ruled lines
          for (let i = 0; i < lineYs.length; i++) {
            const ly = lineYs[i];
            const endX = i === 2 ? lShortEnd : lEnd;
            if (x >= lStart && x <= endX && y >= ly && y < ly + lineThick) {
              color = line;
            }
          }
          // Subtle vermilion stamp circle
          const dx = x - sealCx;
          const dy = y - sealCy;
          if (dx * dx + dy * dy <= sealR * sealR) {
            color = seal;
          }
        }
      }
      data.writeUIntBE(color, rowOffset + 1 + x * 3, 3);
    }
  }

  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([u32(n), u32(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
