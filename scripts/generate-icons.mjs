import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const publicDir = path.resolve(process.cwd(), 'public');
fs.mkdirSync(publicDir, { recursive: true });

const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  crcTable[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcInput = Buffer.concat([typeBuf, data]);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(crcInput), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

function encodePng(width, height, rgba) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4 + 1;
  const raw = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) {
    raw[y * stride] = 0;
    rgba.copy(raw, y * stride + 1, y * width * 4, (y + 1) * width * 4);
  }
  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    signature,
    chunk('IHDR', ihdr),
    chunk('IDAT', idat),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

function sdRoundedRect(px, py, cx, cy, hw, hh, r) {
  const dx = Math.abs(px - cx) - hw + r;
  const dy = Math.abs(py - cy) - hh + r;
  const qx = Math.max(dx, 0);
  const qy = Math.max(dy, 0);
  return Math.hypot(qx, qy) + Math.min(Math.max(dx, dy), 0) - r;
}

function renderIcon(size, maskable = false) {
  const rgba = Buffer.alloc(size * size * 4);
  const cx = size / 2;
  const cy = size / 2;
  const cardHw = size * (maskable ? 0.5 : 0.46);
  const cardRadius = size * 0.22;

  const badgeScale = maskable ? 0.68 : 0.88;
  const badgeHw = (size * badgeScale) / 2;
  const badgeRadius = size * badgeScale * 0.22;
  const u = size * badgeScale;

  // LinkedIn-inspired crisp geometric "in" + subtle B2B underline bar
  const dotCx = cx - u * 0.21;
  const dotCy = cy - u * 0.22;
  const dotR = u * 0.062;

  const stemCx = dotCx;
  const stemCy = cy + u * 0.06;
  const stemHw = u * 0.056;
  const stemHh = u * 0.17;

  const nLeftCx = cx - u * 0.02;
  const nLeftCy = cy + u * 0.06;
  const nRightCx = cx + u * 0.21;
  const nRightCy = cy + u * 0.085;
  const nArchCy = cy - u * 0.015;
  const nArchOuterR = u * 0.17;
  const nArchInnerR = u * 0.068;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      const px = x + 0.5;
      const py = y + 0.5;
      let r = 243;
      let g = 242;
      let b = 239;
      let a = 255;

      if (!maskable) {
        const dCard = sdRoundedRect(px, py, cx, cy, cardHw, cardHw, cardRadius);
        if (dCard > 1) {
          a = 0;
        }
      }

      const dBadge = sdRoundedRect(px, py, cx, cy, badgeHw, badgeHw, badgeRadius);
      if (dBadge <= 0) {
        // LinkedIn business blue #0A66C2
        r = 10;
        g = 102;
        b = 194;
        a = 255;

        const inDot = Math.hypot(px - dotCx, py - dotCy) <= dotR;
        const inIStem = sdRoundedRect(px, py, stemCx, stemCy, stemHw, stemHh, u * 0.014) <= 0;
        const inNLeft = sdRoundedRect(px, py, nLeftCx, nLeftCy, stemHw, stemHh, u * 0.014) <= 0;
        const inNRight = sdRoundedRect(px, py, nRightCx, nRightCy, stemHw, u * 0.145, u * 0.014) <= 0;

        // Top arch connecting left stem and right leg of "n"
        const archCenterX = (nLeftCx + nRightCx) / 2;
        const distArch = Math.hypot(px - archCenterX, py - nArchCy);
        const inNArch =
          py <= nArchCy + u * 0.02 &&
          distArch <= nArchOuterR &&
          distArch >= nArchInnerR;

        // Subtle B2B progress bar under monogram
        const dBar = sdRoundedRect(
          px,
          py,
          cx,
          cy + u * 0.32,
          u * 0.24,
          u * 0.022,
          u * 0.011
        );

        if (inDot || inIStem || inNLeft || inNRight || inNArch) {
          r = 255;
          g = 255;
          b = 255;
        } else if (dBar <= 0) {
          r = 147;
          g = 197;
          b = 253;
        }
      }

      rgba[idx] = r;
      rgba[idx + 1] = g;
      rgba[idx + 2] = b;
      rgba[idx + 3] = a;
    }
  }
  return encodePng(size, size, rgba);
}

const targets = [
  { file: 'pwa-192x192.png', size: 192, maskable: false },
  { file: 'pwa-512x512.png', size: 512, maskable: false },
  { file: 'pwa-maskable-512x512.png', size: 512, maskable: true },
  { file: 'apple-touch-icon.png', size: 180, maskable: true },
];

for (const t of targets) {
  const png = renderIcon(t.size, t.maskable);
  fs.writeFileSync(path.join(publicDir, t.file), png);
  console.log(`Generated ${t.file} (${png.length} bytes)`);
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" fill="none">
  <rect width="128" height="128" rx="28" fill="#0A66C2"/>
  <circle cx="38" cy="37" r="7.5" fill="#FFFFFF"/>
  <rect x="31" y="51" width="14" height="40" rx="3" fill="#FFFFFF"/>
  <path d="M56 51H69V57C72.2 52.8 77.2 50 84 50C94.5 50 100 57 100 68.5V91H86V70.5C86 64.5 83.2 61 77.8 61C72.2 61 69 65 69 71.5V91H56V51Z" fill="#FFFFFF"/>
  <rect x="34" y="103" width="60" height="5" rx="2.5" fill="#93C5FD"/>
</svg>
`;
fs.writeFileSync(path.join(publicDir, 'favicon.svg'), svg, 'utf8');
console.log('Generated favicon.svg');
