// Gera os ícones PNG em JavaScript puro (sem ImageMagick/Inkscape), para o
// build funcionar igual em Linux, Windows e macOS. O desenho (cadeado branco
// sobre quadrado azul) é alinhado à grade de pixels de cada tamanho, para
// ficar nítido também em 16 px na barra do navegador.
import { deflateSync } from 'node:zlib';

const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});

function crc32(buf) {
  let c = 0xffffffff;
  for (const byte of buf) c = CRC_TABLE[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}

function encodePng(size, rgba) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  const raw = Buffer.alloc((size * 4 + 1) * size);
  for (let y = 0; y < size; y++) rgba.copy(raw, y * (size * 4 + 1) + 1, y * size * 4, (y + 1) * size * 4);
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

// Geometria em pixels, arredondada para a grade do tamanho pedido.
function geometry(size) {
  const r = (v) => Math.round(v * size);
  const bodyL = r(0.25), bodyR = size - bodyL;
  const bodyT = r(0.45), bodyB = r(0.8);
  const stroke = Math.max(2, Math.round(size * 0.09));
  const shackleOuter = (bodyR - bodyL) / 2 - Math.max(1, Math.round(size * 0.06));
  return {
    radius: size * 0.2,
    bodyL, bodyR, bodyT, bodyB,
    bodyRadius: Math.max(1, size * 0.07),
    cx: size / 2,
    shackleCy: r(0.36),
    shackleOuter,
    shackleInner: shackleOuter - stroke,
    holeCy: bodyT + (bodyB - bodyT) * 0.42,
    holeR: Math.max(1, size * 0.065),
    slotW: Math.max(1, Math.round(size * 0.06)),
    slotB: bodyT + (bodyB - bodyT) * 0.72,
    showHole: size >= 24,
  };
}

function inRoundRect(x, y, l, t, rgt, b, rad) {
  if (x < l || x > rgt || y < t || y > b) return false;
  const cx = Math.min(Math.max(x, l + rad), rgt - rad);
  const cy = Math.min(Math.max(y, t + rad), b - rad);
  return (x - cx) ** 2 + (y - cy) ** 2 <= rad * rad;
}

// 0 = transparente, 1 = azul, 2 = branco
function shapeAt(g, size, x, y) {
  if (!inRoundRect(x, y, 0, 0, size, size, g.radius)) return 0;
  if (inRoundRect(x, y, g.bodyL, g.bodyT, g.bodyR, g.bodyB, g.bodyRadius)) {
    if (g.showHole) {
      const inHole = (x - g.cx) ** 2 + (y - g.holeCy) ** 2 <= g.holeR ** 2;
      const inSlot = Math.abs(x - g.cx) <= g.slotW / 2 && y >= g.holeCy && y <= g.slotB;
      if (inHole || inSlot) return 1;
    }
    return 2;
  }
  const d = Math.hypot(x - g.cx, y - g.shackleCy);
  const arc = y <= g.shackleCy && d <= g.shackleOuter && d >= g.shackleInner;
  const legs = y > g.shackleCy && y < g.bodyT + 1 && Math.abs(Math.abs(x - g.cx) - (g.shackleOuter + g.shackleInner) / 2) <= (g.shackleOuter - g.shackleInner) / 2;
  return arc || legs ? 2 : 1;
}

export function renderIcon(size) {
  const blue = [0, 123, 255];
  const white = [255, 255, 255];
  const g = geometry(size);
  const ss = 8;
  const out = Buffer.alloc(size * size * 4);
  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      let r = 0, gg = 0, b = 0, a = 0;
      for (let sy = 0; sy < ss; sy++) {
        for (let sx = 0; sx < ss; sx++) {
          const s = shapeAt(g, size, px + (sx + 0.5) / ss, py + (sy + 0.5) / ss);
          if (!s) continue;
          const c = s === 2 ? white : blue;
          r += c[0]; gg += c[1]; b += c[2]; a += 1;
        }
      }
      const i = (py * size + px) * 4;
      if (a) {
        out[i] = Math.round(r / a);
        out[i + 1] = Math.round(gg / a);
        out[i + 2] = Math.round(b / a);
      }
      out[i + 3] = Math.round((a / (ss * ss)) * 255);
    }
  }
  return encodePng(size, out);
}

export const ICON_SIZES = [16, 32, 48, 128];
