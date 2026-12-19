import React, { useState, useEffect, useRef, useMemo, useCallback, memo, Component } from 'react';
import {
  Undo2, Redo2, ZoomIn, ZoomOut, RotateCcw, Eye, EyeOff, Lock, Unlock,
  Trash2, Copy, FlipHorizontal, ChevronUp, ChevronDown, ChevronLeft, ChevronRight,
  Plus, Search, Share2, Download, Printer, Sparkles, Heart, Flower2, Play, Pause,
  Volume2, VolumeX, Mail, X, Check, Send, SlidersHorizontal, Layers, Wand2,
  Calendar, Settings, FolderHeart, Mic, MicOff, Square, Image, Film, Shield,
  ArrowLeft, SkipForward, RefreshCw, MessageCircle, ExternalLink, Maximize2,
  Minimize2, Info, Music, Palette, Sun, Moon, Gift, Bookmark, AlertTriangle,
  KeyRound, Clock, Upload, Edit3,
} from 'lucide-react';

// ============================================================================
// 0. FONT INJECTION, GLOBAL STYLES & KEYFRAME ANIMATIONS
// ============================================================================
const BLOOMCRAFT_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Alex+Brush&family=Caveat:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Dancing+Script:wght@400;500;600;700&family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&display=swap');

:root {
  --bc-bg: #FAF7F2;
  --bc-bg-soft: #F4EFE6;
  --bc-canvas: #F8F4EC;
  --bc-grid: #DFD8CC;
  --bc-panel: #FFFDF9;
  --bc-border: #E5DDD1;
  --bc-sage: #5E715C;
  --bc-sage-hover: #4C5D4B;
  --bc-blush: #CE938E;
  --bc-gold: #C4A265;
  --bc-ink: #2E2A26;
  --bc-muted: #746C63;
}

.bc-serif { font-family: 'Cormorant Garamond', 'Playfair Display', Georgia, serif; }
.bc-display { font-family: 'Playfair Display', 'Cormorant Garamond', Georgia, serif; }
.bc-sans { font-family: 'Inter', system-ui, -apple-system, sans-serif; }

.bc-canvas-dots {
  background-image: radial-gradient(var(--bc-grid) 1px, transparent 1px);
  background-size: 22px 22px;
}

.bc-thin-scroll::-webkit-scrollbar { width: 6px; height: 6px; }
.bc-thin-scroll::-webkit-scrollbar-track { background: transparent; }
.bc-thin-scroll::-webkit-scrollbar-thumb { background: #D7CEBF; border-radius: 999px; }
.bc-thin-scroll::-webkit-scrollbar-thumb:hover { background: #BDB2A0; }

@keyframes bcSwaySoft {
  0%, 100% { transform: rotate(-1.6deg) translateX(-1px); }
  50% { transform: rotate(1.6deg) translateX(1px); }
}
@keyframes bcSwayDreamy {
  0%, 100% { transform: rotate(-3.1deg) translateX(-2px) translateY(0px); }
  50% { transform: rotate(3.1deg) translateX(2px) translateY(-2px); }
}
@keyframes bcPetalFall {
  0% { transform: translate3d(0, -8vh, 0) rotate(0deg); opacity: 0; }
  10% { opacity: 0.92; }
  85% { opacity: 0.85; }
  100% { transform: translate3d(var(--drift, 40px), 108vh, 0) rotate(360deg); opacity: 0; }
}
@keyframes bcGoldDrift {
  0%, 100% { transform: translate3d(0, 0, 0) scale(0.8); opacity: 0.25; }
  50% { transform: translate3d(14px, -24px, 0) scale(1.25); opacity: 0.92; }
}
@keyframes bcSparkle {
  0%, 100% { transform: scale(0.3) rotate(0deg); opacity: 0; }
  50% { transform: scale(1.1) rotate(45deg); opacity: 0.95; }
}
@keyframes bcButterflyFloat {
  0% { transform: translate3d(-10vw, 25vh, 0) scale(0.85) rotate(-8deg); opacity: 0; }
  15% { opacity: 0.95; }
  50% { transform: translate3d(48vw, 12vh, 0) scale(1) rotate(6deg); opacity: 0.95; }
  85% { opacity: 0.9; }
  100% { transform: translate3d(108vw, 32vh, 0) scale(0.82) rotate(-4deg); opacity: 0; }
}
@keyframes bcBloomIn {
  0% { opacity: 0; transform: translate3d(0, 26px, 0) scale(0.28) rotate(-14deg); filter: blur(2px); }
  65% { opacity: 1; transform: translate3d(0, -4px, 0) scale(1.05) rotate(2deg); filter: blur(0px); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1) rotate(0deg); filter: blur(0px); }
}
@keyframes bcStemFade {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes bcInkReveal {
  0% { clip-path: inset(0 100% 0 0); opacity: 0.35; }
  100% { clip-path: inset(0 0% 0 0); opacity: 1; }
}
@keyframes bcFlameFlicker {
  0%, 100% { transform: scale(1, 1) rotate(-2deg); opacity: 0.92; }
  50% { transform: scale(0.92, 1.12) rotate(3deg); opacity: 1; }
}
@keyframes bcWaveBar {
  0%, 100% { height: 22%; }
  50% { height: 95%; }
}
@keyframes bcHugBurst {
  0% { transform: translate3d(0, 0, 0) scale(0.5); opacity: 1; }
  100% { transform: translate3d(var(--hx, 0px), var(--hy, -90px), 0) scale(1.3); opacity: 0; }
}
@keyframes bcEnvelopeGlow {
  0%, 100% { opacity: 0.45; transform: scale(1); }
  50% { opacity: 0.85; transform: scale(1.05); }
}

@media (prefers-reduced-motion: reduce) {
  .bc-anim-safe { animation: none !important; transition-duration: 0.01ms !important; }
}

.bc-no-tap {
  -webkit-tap-highlight-color: transparent;
}
.bc-safe-pb {
  padding-bottom: env(safe-area-inset-bottom, 0px);
}
.bc-scroll-pane {
  overflow-y: auto;
  overflow-x: hidden;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
  touch-action: pan-y;
}
.bc-scroll-x {
  overflow-x: auto;
  overflow-y: hidden;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior-x: contain;
  touch-action: pan-x;
  scrollbar-width: none;
}
.bc-scroll-x::-webkit-scrollbar { display: none; }
.bc-catalog-card {
  content-visibility: auto;
  contain-intrinsic-size: 92px 112px;
  contain: layout style paint;
}
.bc-stem {
  will-change: transform;
  backface-visibility: hidden;
}
@media (min-width: 1024px) {
  .bc-stem { filter: drop-shadow(0 3px 5px rgba(46,42,38,0.14)); }
  .bc-stem-selected { filter: drop-shadow(0 6px 14px rgba(94,113,92,0.38)); }
}
@media (max-width: 1023px) {
  .bc-stem { filter: none; }
  .bc-stem-selected { filter: drop-shadow(0 2px 5px rgba(94,113,92,0.34)); }
}

@media print {
  body * { visibility: hidden !important; }
  #bloomcraft-print-area, #bloomcraft-print-area * { visibility: visible !important; }
  #bloomcraft-print-area {
    position: fixed !important;
    inset: 0 !important;
    width: 100vw !important;
    height: auto !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    background: #FFFFFF !important;
    box-shadow: none !important;
    margin: 0 !important;
    padding: 0 !important;
    z-index: 999999 !important;
  }
}
`;

// Stage geometry anchor: nestles blooms comfortably above the wrap/vase rim
// while ConvergingStemsSVG extends every stem down inside the container.
const STEM_BASE_Y = 236;

// ============================================================================
// 1. PURE-JS PROTOTYPE-SAFE LZ-STRING (Stateless URL Compression)
// ============================================================================
const LZ_KEY_URI = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$';
const LZ_BASE_REV = Object.create(null);
function lzGetBaseValue(alphabet, character) {
  if (!LZ_BASE_REV[alphabet]) {
    const map = Object.create(null);
    for (let i = 0; i < alphabet.length; i++) map[alphabet.charAt(i)] = i;
    LZ_BASE_REV[alphabet] = map;
  }
  return LZ_BASE_REV[alphabet][character];
}

const LZString = {
  compressToEncodedURIComponent(input) {
    if (input == null) return '';
    return LZString._compress(String(input), 6, (a) => LZ_KEY_URI.charAt(a));
  },
  decompressFromEncodedURIComponent(input) {
    if (input == null) return '';
    if (input === '') return null;
    const cleaned = String(input).replace(/ /g, '+');
    return LZString._decompress(cleaned.length, 32, (idx) => lzGetBaseValue(LZ_KEY_URI, cleaned.charAt(idx)));
  },
  _compress(uncompressed, bitsPerChar, getCharFromInt) {
    if (uncompressed == null) return '';
    const dict = Object.create(null);
    const dictToCreate = Object.create(null);
    let c = '';
    let wc = '';
    let w = '';
    let enlargeIn = 2;
    let dictSize = 3;
    let numBits = 2;
    const data = [];
    let dataVal = 0;
    let dataPos = 0;

    const writeBit = (bit) => {
      dataVal = (dataVal << 1) | bit;
      if (dataPos === bitsPerChar - 1) {
        dataPos = 0;
        data.push(getCharFromInt(dataVal));
        dataVal = 0;
      } else dataPos++;
    };
    const writeBits = (val, n) => {
      let v = val;
      for (let i = 0; i < n; i++) {
        writeBit(v & 1);
        v >>= 1;
      }
    };
    const checkEnlarge = () => {
      enlargeIn--;
      if (enlargeIn === 0) {
        enlargeIn = Math.pow(2, numBits);
        numBits++;
      }
    };

    for (let ii = 0; ii < uncompressed.length; ii++) {
      c = uncompressed.charAt(ii);
      if (dict[c] === undefined) {
        dict[c] = dictSize++;
        dictToCreate[c] = true;
      }
      wc = w + c;
      if (dict[wc] !== undefined) {
        w = wc;
      } else {
        if (dictToCreate[w] !== undefined) {
          if (w.charCodeAt(0) < 256) {
            writeBits(0, numBits);
            writeBits(w.charCodeAt(0), 8);
          } else {
            writeBits(1, numBits);
            writeBits(w.charCodeAt(0), 16);
          }
          checkEnlarge();
          delete dictToCreate[w];
        } else {
          writeBits(dict[w], numBits);
        }
        checkEnlarge();
        dict[wc] = dictSize++;
        w = String(c);
      }
    }

    if (w !== '') {
      if (dictToCreate[w] !== undefined) {
        if (w.charCodeAt(0) < 256) {
          writeBits(0, numBits);
          writeBits(w.charCodeAt(0), 8);
        } else {
          writeBits(1, numBits);
          writeBits(w.charCodeAt(0), 16);
        }
        checkEnlarge();
        delete dictToCreate[w];
      } else {
        writeBits(dict[w], numBits);
      }
      checkEnlarge();
    }

    writeBits(2, numBits);
    while (true) {
      dataVal <<= 1;
      if (dataPos === bitsPerChar - 1) {
        data.push(getCharFromInt(dataVal));
        break;
      }
      dataPos++;
    }
    return data.join('');
  },
  _decompress(length, resetValue, getNextValue) {
    const dictionary = [];
    let enlargeIn = 4;
    let dictSize = 4;
    let numBits = 3;
    let entry = '';
    const result = [];
    let w;
    let c;
    const data = { val: getNextValue(0), position: resetValue, index: 1 };
    if (data.val === undefined) return null;

    const readBits = (maxpower) => {
      let bits = 0;
      let power = 1;
      while (power !== maxpower) {
        const resb = data.val & data.position;
        data.position >>= 1;
        if (data.position === 0) {
          data.position = resetValue;
          if (data.index >= length) return bits;
          const nv = getNextValue(data.index++);
          if (nv === undefined) return -1;
          data.val = nv;
        }
        bits |= (resb > 0 ? 1 : 0) * power;
        power <<= 1;
      }
      return bits;
    };

    for (let i = 0; i < 3; i++) dictionary[i] = i;
    const next = readBits(4);
    if (next < 0) return null;
    switch (next) {
      case 0: {
        const b = readBits(256);
        if (b < 0) return null;
        c = String.fromCharCode(b);
        break;
      }
      case 1: {
        const b = readBits(65536);
        if (b < 0) return null;
        c = String.fromCharCode(b);
        break;
      }
      case 2:
        return '';
      default:
        return null;
    }
    dictionary[3] = c;
    w = c;
    result.push(c);

    while (true) {
      if (data.index > length) return '';
      const code = readBits(Math.pow(2, numBits));
      if (code < 0) return null;
      let cc = code;
      switch (cc) {
        case 0: {
          const b = readBits(256);
          if (b < 0) return null;
          dictionary[dictSize++] = String.fromCharCode(b);
          cc = dictSize - 1;
          enlargeIn--;
          break;
        }
        case 1: {
          const b = readBits(65536);
          if (b < 0) return null;
          dictionary[dictSize++] = String.fromCharCode(b);
          cc = dictSize - 1;
          enlargeIn--;
          break;
        }
        case 2:
          return result.join('');
        default:
          break;
      }
      if (enlargeIn === 0) {
        enlargeIn = Math.pow(2, numBits);
        numBits++;
      }
      if (dictionary[cc]) {
        entry = dictionary[cc];
      } else if (cc === dictSize) {
        entry = w + w.charAt(0);
      } else {
        return null;
      }
      result.push(entry);
      dictionary[dictSize++] = w + entry.charAt(0);
      enlargeIn--;
      w = entry;
      if (enlargeIn === 0) {
        enlargeIn = Math.pow(2, numBits);
        numBits++;
      }
    }
  },
};

// ============================================================================
// 2. PURE-JS ISO/IEC 18004 SCANNABLE QR CODE GENERATOR (Byte Mode, ECC-L, v1-25)
// ============================================================================
const QR_GF_EXP = new Uint8Array(512);
const QR_GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    QR_GF_EXP[i] = x;
    QR_GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) QR_GF_EXP[i] = QR_GF_EXP[i - 255];
})();

function qrPolyMul(p, q) {
  const res = new Uint8Array(p.length + q.length - 1);
  for (let i = 0; i < p.length; i++) {
    if (!p[i]) continue;
    for (let j = 0; j < q.length; j++) {
      if (!q[j]) continue;
      res[i + j] ^= QR_GF_EXP[QR_GF_LOG[p[i]] + QR_GF_LOG[q[j]]];
    }
  }
  return res;
}

function qrRsGenPoly(ecLen) {
  let g = new Uint8Array([1]);
  for (let i = 0; i < ecLen; i++) g = qrPolyMul(g, new Uint8Array([1, QR_GF_EXP[i]]));
  return g;
}

function qrRsEncode(data, ecLen) {
  const gen = qrRsGenPoly(ecLen);
  const buf = new Uint8Array(data.length + ecLen);
  buf.set(data, 0);
  for (let i = 0; i < data.length; i++) {
    const coef = buf[i];
    if (coef !== 0) {
      for (let j = 1; j < gen.length; j++) {
        buf[i + j] ^= QR_GF_EXP[QR_GF_LOG[gen[j]] + QR_GF_LOG[coef]];
      }
    }
  }
  return buf.slice(data.length);
}

const QR_EC_L = [
  null,
  [7, 1, 19, 0, 0], [10, 1, 34, 0, 0], [15, 1, 55, 0, 0], [20, 1, 80, 0, 0], [26, 1, 108, 0, 0],
  [18, 2, 68, 0, 0], [20, 2, 78, 0, 0], [24, 2, 97, 0, 0], [30, 2, 116, 0, 0], [18, 2, 68, 2, 69],
  [20, 4, 81, 0, 0], [24, 2, 92, 2, 93], [26, 4, 107, 0, 0], [30, 3, 115, 1, 116], [22, 5, 87, 1, 88],
  [24, 5, 98, 1, 99], [28, 1, 107, 5, 108], [30, 5, 120, 1, 121], [28, 3, 113, 4, 114], [28, 3, 107, 5, 108],
  [28, 4, 116, 4, 117], [28, 2, 111, 7, 112], [30, 4, 121, 5, 122], [30, 6, 117, 4, 118], [26, 8, 106, 4, 107],
];

const QR_ALIGN = [
  null,
  [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50],
  [6, 30, 54], [6, 32, 58], [6, 34, 62], [6, 26, 46, 66], [6, 26, 48, 70], [6, 26, 50, 74], [6, 30, 54, 78],
  [6, 30, 56, 82], [6, 30, 58, 86], [6, 34, 62, 90], [6, 28, 50, 72, 94], [6, 26, 50, 74, 98],
  [6, 30, 54, 78, 102], [6, 28, 54, 80, 106], [6, 32, 58, 84, 110],
];

function qrBchDigit(data) {
  let d = 0;
  let v = data;
  while (v !== 0) { d++; v >>>= 1; }
  return d;
}
function qrFormatBits(mask) {
  const data = (1 << 3) | mask;
  let d = data << 10;
  while (qrBchDigit(d) - qrBchDigit(0x537) >= 0) d ^= 0x537 << (qrBchDigit(d) - qrBchDigit(0x537));
  return ((data << 10) | d) ^ 0x5412;
}
function qrVersionBits(ver) {
  let d = ver << 12;
  while (qrBchDigit(d) - qrBchDigit(0x1f25) >= 0) d ^= 0x1f25 << (qrBchDigit(d) - qrBchDigit(0x1f25));
  return (ver << 12) | d;
}
function qrMaskFn(mask, r, c) {
  switch (mask) {
    case 0: return (r + c) % 2 === 0;
    case 1: return r % 2 === 0;
    case 2: return c % 3 === 0;
    case 3: return (r + c) % 3 === 0;
    case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
    case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
    case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
    case 7: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
    default: return false;
  }
}

function qrPenalty(mat) {
  const n = mat.length;
  let pen = 0;
  for (let r = 0; r < n; r++) {
    let run = 1;
    for (let c = 1; c < n; c++) {
      if (mat[r][c] === mat[r][c - 1]) run++;
      else { if (run >= 5) pen += run - 2; run = 1; }
    }
    if (run >= 5) pen += run - 2;
  }
  for (let c = 0; c < n; c++) {
    let run = 1;
    for (let r = 1; r < n; r++) {
      if (mat[r][c] === mat[r - 1][c]) run++;
      else { if (run >= 5) pen += run - 2; run = 1; }
    }
    if (run >= 5) pen += run - 2;
  }
  for (let r = 0; r < n - 1; r++) {
    for (let c = 0; c < n - 1; c++) {
      const s = mat[r][c] + mat[r][c + 1] + mat[r + 1][c] + mat[r + 1][c + 1];
      if (s === 0 || s === 4) pen += 3;
    }
  }
  return pen;
}

function generateQRMatrix(text) {
  try {
    const bytes = new TextEncoder().encode(String(text || ''));
    let ver = 0;
    for (let v = 1; v <= 25; v++) {
      const [, g1c, g1d, g2c, g2d] = QR_EC_L[v];
      const totalDataBytes = g1c * g1d + g2c * g2d;
      const ccBits = v < 10 ? 8 : 16;
      const neededBits = 4 + ccBits + bytes.length * 8;
      if (neededBits <= totalDataBytes * 8) { ver = v; break; }
    }
    if (!ver) return null;

    const [ecLen, g1c, g1d, g2c, g2d] = QR_EC_L[ver];
    const totalDataBytes = g1c * g1d + g2c * g2d;
    const bits = [];
    const pushBits = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
    pushBits(0b0100, 4);
    pushBits(bytes.length, ver < 10 ? 8 : 16);
    for (let i = 0; i < bytes.length; i++) pushBits(bytes[i], 8);
    const term = Math.min(4, totalDataBytes * 8 - bits.length);
    for (let i = 0; i < term; i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);
    const data = [];
    for (let i = 0; i < bits.length; i += 8) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      data.push(b);
    }
    let padToggle = true;
    while (data.length < totalDataBytes) { data.push(padToggle ? 0xec : 0x11); padToggle = !padToggle; }

    const blocks = [];
    const ecBlocks = [];
    let offset = 0;
    for (let i = 0; i < g1c; i++) {
      const sl = new Uint8Array(data.slice(offset, offset + g1d));
      offset += g1d;
      blocks.push(sl);
      ecBlocks.push(qrRsEncode(sl, ecLen));
    }
    for (let i = 0; i < g2c; i++) {
      const sl = new Uint8Array(data.slice(offset, offset + g2d));
      offset += g2d;
      blocks.push(sl);
      ecBlocks.push(qrRsEncode(sl, ecLen));
    }
    const stream = [];
    const maxData = Math.max(g1d, g2d);
    for (let i = 0; i < maxData; i++) for (const b of blocks) if (i < b.length) stream.push(b[i]);
    for (let i = 0; i < ecLen; i++) for (const eb of ecBlocks) stream.push(eb[i]);

    const size = ver * 4 + 17;
    const base = Array.from({ length: size }, () => Array(size).fill(null));
    const drawFinder = (r0, c0) => {
      for (let r = -1; r <= 7; r++) {
        for (let c = -1; c <= 7; c++) {
          const rr = r0 + r, cc = c0 + c;
          if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
          const on = (r >= 0 && r <= 6 && (c === 0 || c === 6)) ||
            (c >= 0 && c <= 6 && (r === 0 || r === 6)) ||
            (r >= 2 && r <= 4 && c >= 2 && c <= 4);
          base[rr][cc] = on ? 1 : 0;
        }
      }
    };
    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);
    for (let i = 8; i < size - 8; i++) {
      base[6][i] = i % 2 === 0 ? 1 : 0;
      base[i][6] = i % 2 === 0 ? 1 : 0;
    }
    const coords = QR_ALIGN[ver];
    for (const r of coords) {
      for (const c of coords) {
        if (base[r][c] !== null) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const on = Math.max(Math.abs(dr), Math.abs(dc)) === 2 || (dr === 0 && dc === 0);
            base[r + dr][c + dc] = on ? 1 : 0;
          }
        }
      }
    }
    for (let i = 0; i < 9; i++) {
      if (base[8][i] === null) base[8][i] = 0;
      if (base[i][8] === null) base[i][8] = 0;
    }
    for (let i = size - 8; i < size; i++) {
      if (base[8][i] === null) base[8][i] = 0;
      if (base[i][8] === null) base[i][8] = 0;
    }
    base[size - 8][8] = 1;
    if (ver >= 7) {
      const vb = qrVersionBits(ver);
      for (let i = 0; i < 18; i++) {
        const bit = (vb >>> i) & 1;
        base[Math.floor(i / 3)][(i % 3) + size - 11] = bit;
        base[(i % 3) + size - 11][Math.floor(i / 3)] = bit;
      }
    }

    const isFunc = base.map((row) => row.map((v) => v !== null));
    let bitIdx = 0;
    const totalBits = stream.length * 8;
    let inc = -1;
    let row = size - 1;
    for (let col = size - 1; col > 0; col -= 2) {
      if (col === 6) col--;
      while (true) {
        for (let c = 0; c < 2; c++) {
          const cc = col - c;
          if (!isFunc[row][cc]) {
            let b = 0;
            if (bitIdx < totalBits) {
              b = (stream[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1;
              bitIdx++;
            }
            base[row][cc] = b;
          }
        }
        row += inc;
        if (row < 0 || row >= size) {
          row -= inc;
          inc = -inc;
          break;
        }
      }
    }

    let bestMat = null;
    let bestPen = Infinity;
    for (let m = 0; m < 8; m++) {
      const mat = base.map((rArr, r) => rArr.map((v, c) => (isFunc[r][c] ? v : v ^ (qrMaskFn(m, r, c) ? 1 : 0))));
      const fb = qrFormatBits(m);
      for (let i = 0; i < 15; i++) {
        const bit = (fb >>> i) & 1;
        if (i < 6) mat[i][8] = bit;
        else if (i < 8) mat[i + 1][8] = bit;
        else mat[size - 15 + i][8] = bit;
        if (i < 8) mat[8][size - i - 1] = bit;
        else if (i < 9) mat[8][15 - i] = bit;
        else mat[8][15 - i - 1] = bit;
      }
      const pen = qrPenalty(mat);
      if (pen < bestPen) { bestPen = pen; bestMat = mat; }
    }
    return bestMat;
  } catch {
    return null;
  }
}

const QRCodeSVG = memo(({ value, size = 112, fgColor = '#2E2A26', bgColor = '#FFFFFF', id }) => {
  const matrix = useMemo(() => generateQRMatrix(value), [value]);
  if (!matrix) {
    return (
      <div
        style={{ width: size, height: size, background: bgColor }}
        className="flex items-center justify-center border border-[#E5DDD1] text-[10px] text-[#746C63] text-center p-2"
      >
        Link too long for QR
      </div>
    );
  }
  const quiet = 4;
  const vb = matrix.length + quiet * 2;
  return (
    <svg
      id={id}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${vb} ${vb}`}
      width={size}
      height={size}
      role="img"
      aria-label="Scannable QR Code for interactive BloomCraft bouquet"
      style={{ shapeRendering: 'crispEdges', background: bgColor, display: 'block' }}
    >
      <rect width={vb} height={vb} fill={bgColor} />
      {matrix.map((row, r) =>
        row.map((cell, c) =>
          cell ? <rect key={`${r}-${c}`} x={c + quiet} y={r + quiet} width="1.02" height="1.02" fill={fgColor} /> : null
        )
      )}
    </svg>
  );
});

// ============================================================================
// 3. BUILT-IN WEB AUDIO ENGINE (Music + Custom Music Box + Layered Nature)
// ============================================================================
const AUDIO_TRACKS = {
  piano: { id: 'piano', label: 'Soft Piano Melodies' },
  musicbox: { id: 'musicbox', label: 'Gentle Music Box' },
  harp: { id: 'harp', label: 'Morning Harp' },
  custom: { id: 'custom', label: 'My Pocket Music Box' },
  none: { id: 'none', label: 'No Music' },
};

const NATURE_SOUNDS = [
  { id: 'rain', label: 'Rain on Window', emoji: '🌧️' },
  { id: 'chimes', label: 'Soft Wind Chimes', emoji: '🎐' },
  { id: 'fireplace', label: 'Warm Fireplace', emoji: '🔥' },
  { id: 'crickets', label: 'Night Crickets', emoji: '🌙' },
];

const MUSIC_BOX_NOTES = [
  { idx: '0', label: 'C5', freq: 523.25 },
  { idx: '1', label: 'D5', freq: 587.33 },
  { idx: '2', label: 'E5', freq: 659.25 },
  { idx: '3', label: 'G5', freq: 783.99 },
  { idx: '4', label: 'A5', freq: 880.0 },
  { idx: '5', label: 'C6', freq: 1046.5 },
];

const MELODY_PRESETS = [
  { id: 'lullaby', label: 'Lullaby', pattern: '245420--' },
  { id: 'sunshine', label: 'Morning', pattern: '02353201' },
  { id: 'birthday', label: 'Celebrate', pattern: '001032--' },
  { id: 'dreamy', label: 'Starlight', pattern: '54321235' },
];

class AmbientAudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.natureMaster = null;
    this.recordDest = null;
    this.track = 'none';
    this.customMelody = '0245420-';
    this.natureSounds = [];
    this.playing = false;
    this.muted = false;
    this.elapsed = 0;
    this.step = 0;
    this.timer = null;
    this.tickTimer = null;
    this.natureTimers = [];
    this.rainNode = null;
    this.fireNode = null;
    this.listeners = new Set();
  }
  getState() {
    return {
      playing: this.playing,
      muted: this.muted,
      track: this.track,
      elapsed: this.elapsed,
      natureSounds: this.natureSounds,
    };
  }
  subscribe(fn) {
    this.listeners.add(fn);
    fn(this.getState());
    return () => this.listeners.delete(fn);
  }
  emit() {
    const state = this.getState();
    this.listeners.forEach((fn) => fn(state));
  }
  ensureCtx() {
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return false;
        this.ctx = new AudioCtx();
        this.master = this.ctx.createGain();
        this.master.gain.value = this.muted ? 0 : 0.22;
        this.master.connect(this.ctx.destination);
        this.natureMaster = this.ctx.createGain();
        this.natureMaster.gain.value = this.muted ? 0 : 0.14;
        this.natureMaster.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return true;
    } catch {
      return false;
    }
  }
  attachMediaStream() {
    if (!this.ensureCtx()) return null;
    try {
      if (!this.recordDest && typeof this.ctx.createMediaStreamDestination === 'function') {
        this.recordDest = this.ctx.createMediaStreamDestination();
        this.master.connect(this.recordDest);
        this.natureMaster.connect(this.recordDest);
      }
      return this.recordDest ? this.recordDest.stream : null;
    } catch {
      return null;
    }
  }
  playNote(freq, duration = 2.6, type = 'sine', gainVal = 0.22, delay = 0) {
    if (!this.ctx || !this.master) return;
    try {
      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(gainVal, now + 0.045);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(this.master);
      osc.start(now);
      osc.stop(now + duration + 0.06);
    } catch { /* ignore */ }
  }
  playHugChime() {
    if (!this.ensureCtx()) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.playNote(f, 1.4, 'sine', 0.14, i * 0.08);
    });
  }
  stopNature() {
    this.natureTimers.forEach((t) => clearInterval(t));
    this.natureTimers = [];
    if (this.rainNode) { try { this.rainNode.stop(); } catch { /* ignore */ } this.rainNode = null; }
    if (this.fireNode) { try { this.fireNode.stop(); } catch { /* ignore */ } this.fireNode = null; }
  }
  startNature(list) {
    this.stopNature();
    this.natureSounds = Array.isArray(list) ? list : [];
    if (!this.playing || !this.natureSounds.length || !this.ctx || !this.natureMaster) return;
    const makeNoise = (filterType, freq, q, vol) => {
      const len = this.ctx.sampleRate * 2;
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const out = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        out[i] = (last + 0.03 * w) / 1.03;
        last = out[i];
        out[i] *= 2.4;
      }
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const flt = this.ctx.createBiquadFilter();
      flt.type = filterType;
      flt.frequency.value = freq;
      flt.Q.value = q;
      const g = this.ctx.createGain();
      g.gain.value = vol;
      src.connect(flt);
      flt.connect(g);
      g.connect(this.natureMaster);
      src.start();
      return src;
    };
    if (this.natureSounds.includes('rain')) this.rainNode = makeNoise('bandpass', 1200, 0.7, 0.45);
    if (this.natureSounds.includes('fireplace')) this.fireNode = makeNoise('lowpass', 320, 0.8, 0.55);
    if (this.natureSounds.includes('chimes')) {
      const freqs = [1046.5, 1174.66, 1318.5, 1567.98, 1760];
      this.natureTimers.push(setInterval(() => {
        if (!this.playing) return;
        this.playNote(freqs[Math.floor(Math.random() * freqs.length)], 3.0, 'sine', 0.06);
      }, 2400));
    }
    if (this.natureSounds.includes('crickets')) {
      this.natureTimers.push(setInterval(() => {
        if (!this.playing) return;
        this.playNote(3950, 0.08, 'sine', 0.015, 0);
        this.playNote(4050, 0.08, 'sine', 0.015, 0.11);
      }, 1700));
    }
  }
  play(track, customMelody = null, natureSounds = null) {
    if (customMelody !== null) this.customMelody = customMelody;
    if (natureSounds !== null) this.natureSounds = natureSounds;
    if (track === 'none' && (!this.natureSounds || this.natureSounds.length === 0)) {
      this.pause();
      this.track = 'none';
      this.emit();
      return;
    }
    if (!this.ensureCtx()) return;
    this.pause(true);
    this.track = track;
    this.playing = true;
    const pianoChords = [
      [261.63, 329.63, 392.0, 493.88],
      [220.0, 261.63, 329.63, 392.0],
      [174.61, 220.0, 261.63, 329.63],
      [196.0, 246.94, 293.66, 392.0],
    ];
    const tick = () => {
      if (!this.playing) return;
      if (this.track === 'piano') {
        const ch = pianoChords[Math.floor(this.step / 4) % pianoChords.length];
        const f = ch[this.step % 4];
        this.playNote(f, 3.4, 'sine', 0.22);
        if (this.step % 4 === 0) this.playNote(f / 2, 4.2, 'triangle', 0.1);
        this.step++;
      } else if (this.track === 'musicbox') {
        const seq = [523.25, 659.25, 783.99, 659.25, 880, 783.99, 659.25, 587.33];
        this.playNote(seq[this.step % seq.length], 2.0, 'sine', 0.14);
        this.step++;
      } else if (this.track === 'harp') {
        const arp = [261.63, 329.63, 392.0, 523.25, 659.25, 783.99, 659.25, 523.25];
        this.playNote(arp[this.step % arp.length], 2.8, 'triangle', 0.13);
        this.step++;
      } else if (this.track === 'custom') {
        const ch = (this.customMelody || '0245420-')[this.step % 8];
        if (ch && ch !== '-') {
          const n = MUSIC_BOX_NOTES[Number(ch)];
          if (n) this.playNote(n.freq, 1.9, 'sine', 0.16);
        }
        this.step++;
      }
    };
    const interval = this.track === 'piano' ? 760 : this.track === 'harp' ? 520 : 480;
    if (this.track !== 'none') {
      tick();
      this.timer = setInterval(tick, interval);
    }
    this.startNature(this.natureSounds);
    this.tickTimer = setInterval(() => {
      if (!this.playing) return;
      this.elapsed++;
      this.emit();
    }, 1000);
    this.emit();
  }
  pause(keepElapsed = false) {
    this.playing = false;
    if (this.timer) { clearInterval(this.timer); this.timer = null; }
    if (this.tickTimer) { clearInterval(this.tickTimer); this.tickTimer = null; }
    this.stopNature();
    if (!keepElapsed) this.emit();
  }
  toggle(track, customMelody, natureSounds) {
    if (this.playing) this.pause();
    else this.play(track || this.track || 'piano', customMelody, natureSounds);
  }
  setMuted(m) {
    this.muted = Boolean(m);
    if (this.master && this.ctx) this.master.gain.setTargetAtTime(this.muted ? 0 : 0.22, this.ctx.currentTime, 0.05);
    if (this.natureMaster && this.ctx) this.natureMaster.gain.setTargetAtTime(this.muted ? 0 : 0.14, this.ctx.currentTime, 0.05);
    this.emit();
  }
  updateNature(list) {
    this.natureSounds = Array.isArray(list) ? list : [];
    if (this.playing) this.startNature(this.natureSounds);
    this.emit();
  }
  formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  }
}

const audioEngine = new AmbientAudioEngine();

// ============================================================================
// 4. WEB CRYPTO AES-GCM ENCRYPTION & LOCAL INDEXEDDB MEDIA STORE
// ============================================================================
function bufToB64(buf) {
  const bytes = new Uint8Array(buf);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}
function b64ToBuf(b64) {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
async function deriveAesKey(passcode, salt) {
  const enc = new TextEncoder();
  const baseKey = await window.crypto.subtle.importKey('raw', enc.encode(passcode), 'PBKDF2', false, ['deriveKey']);
  return window.crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations: 120000, hash: 'SHA-256' },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}
async function encryptJsonPayload(obj, passcode) {
  if (!window.crypto?.subtle) throw new Error('Encryption requires a secure HTTPS browser context.');
  const salt = window.crypto.getRandomValues(new Uint8Array(16));
  const iv = window.crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveAesKey(passcode, salt);
  const plain = new TextEncoder().encode(JSON.stringify(obj));
  const ct = await window.crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, plain);
  return JSON.stringify({ v: 1, s: bufToB64(salt), i: bufToB64(iv), c: bufToB64(ct) });
}
async function decryptJsonPayload(bundleStr, passcode) {
  if (!window.crypto?.subtle) throw new Error('Decryption requires a secure HTTPS browser context.');
  const pkg = JSON.parse(bundleStr);
  const key = await deriveAesKey(passcode, b64ToBuf(pkg.s));
  const pt = await window.crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64ToBuf(pkg.i) }, key, b64ToBuf(pkg.c));
  return JSON.parse(new TextDecoder().decode(pt));
}

const IDB_NAME = 'bloomcraft_media_v1';
const IDB_STORE = 'attachments';
function openMediaDB() {
  return new Promise((resolve, reject) => {
    try {
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => req.result.createObjectStore(IDB_STORE);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    } catch (e) { reject(e); }
  });
}
async function saveLocalMedia(key, val) {
  try {
    const db = await openMediaDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(val, key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  } catch { return false; }
}
async function loadLocalMedia(key) {
  try {
    const db = await openMediaDB();
    return new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  } catch { return null; }
}
async function deleteLocalMedia(key) {
  try {
    const db = await openMediaDB();
    const tx = db.transaction(IDB_STORE, 'readwrite');
    tx.objectStore(IDB_STORE).delete(key);
  } catch { /* ignore */ }
}

function compressPhotoFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new window.Image();
      img.onload = () => {
        const max = 960;
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * scale);
        c.height = Math.round(img.height * scale);
        const ctx = c.getContext('2d');
        ctx.drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL('image/jpeg', 0.8));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// ============================================================================
// 5. DESIGN PALETTES, THEMES, WRAPS, VASES, RIBBONS, ENVELOPES & FONTS
// ============================================================================
const COLOR_PRESETS = {
  blush: { name: 'Blush', outer: '#F6D1CF', mid: '#E8A5A7', deep: '#C2747C', core: '#7C434C' },
  ivory: { name: 'Ivory', outer: '#FFFDF8', mid: '#F4ECDD', deep: '#D8C7AB', core: '#8A7559' },
  white: { name: 'Snow', outer: '#FFFFFF', mid: '#F0F1EE', deep: '#CDD1C8', core: '#8C8469' },
  dusty: { name: 'Dusty Rose', outer: '#E5B8BD', mid: '#CA8E97', deep: '#9E616D', core: '#633841' },
  crimson: { name: 'Crimson', outer: '#C65360', mid: '#9A2E3E', deep: '#6C1927', core: '#3D0D16' },
  burgundy: { name: 'Burgundy', outer: '#8E3E4F', mid: '#632433', deep: '#41131E', core: '#260910' },
  coral: { name: 'Coral', outer: '#FAD0BE', mid: '#EA9176', deep: '#C6604D', core: '#8C3E31' },
  peach: { name: 'Peach', outer: '#FCE0CB', mid: '#F1B08E', deep: '#CE7E5F', core: '#8D4F39' },
  apricot: { name: 'Apricot', outer: '#FCE7CA', mid: '#F0BE82', deep: '#C88E50', core: '#845829' },
  butter: { name: 'Butter', outer: '#FDF5CA', mid: '#F2DC84', deep: '#CFAF49', core: '#826925' },
  lavender: { name: 'Lavender', outer: '#E6DCF4', mid: '#C1AEDF', deep: '#8B74B4', core: '#544374' },
  sky: { name: 'Sky Blue', outer: '#DCECF8', mid: '#A3CBE8', deep: '#6896BF', core: '#3A5E82' },
  sakura: { name: 'Sakura', outer: '#FDE7EE', mid: '#F7C2D3', deep: '#D88AA5', core: '#9A546E' },
  sage: { name: 'Sage Mist', outer: '#E2EBE0', mid: '#B9CEB6', deep: '#7F9B7D', core: '#4E654D' },
};
function resolveColor(defaultKey, customKey) {
  return COLOR_PRESETS[customKey] || COLOR_PRESETS[defaultKey] || COLOR_PRESETS.blush;
}

const VISUAL_THEMES = {
  'romantic-watercolor': { id: 'romantic-watercolor', name: 'Romantic Watercolor', bg: '#FAF7F2', panel: '#FFFDF9', accent: '#5E715C', ink: '#2E2A26', dark: false, grad: 'radial-gradient(circle at 22% 16%, #FCEFE9 0%, #FAF7F2 56%, #F2EAE0 100%)', desc: 'Warm ivory paper and gentle blush light' },
  'korean-floral': { id: 'korean-floral', name: 'Luxury Korean Floral', bg: '#F7F5F2', panel: '#FFFFFF', accent: '#7D6E63', ink: '#2F2925', dark: false, grad: 'linear-gradient(155deg, #FFFFFF 0%, #F4EFEA 60%, #E9E2D8 100%)', desc: 'Airy minimalist boutique light' },
  'vintage-letter': { id: 'vintage-letter', name: 'Vintage Love Letter', bg: '#F2E7D3', panel: '#F9F1E2', accent: '#8F5B3C', ink: '#3B2C22', dark: false, grad: 'radial-gradient(circle at 75% 20%, #F8EEDB 0%, #EEDEC2 100%)', desc: 'Aged parchment and antique warmth' },
  'enchanted-garden': { id: 'enchanted-garden', name: 'Enchanted Garden', bg: '#1F2C26', panel: '#273830', accent: '#C4A265', ink: '#F5EFE4', dark: true, grad: 'radial-gradient(circle at 50% 28%, #344D41 0%, #1C2922 72%, #141E19 100%)', desc: 'Deep emerald twilight with glowing fireflies' },
  'minimalist-botanical': { id: 'minimalist-botanical', name: 'Minimalist Botanical', bg: '#F5F6F3', panel: '#FCFDFB', accent: '#566A54', ink: '#262B25', dark: false, grad: 'linear-gradient(180deg, #FBFDFB 0%, #EEF1EB 100%)', desc: 'Quiet gallery stone and sage calm' },
  'dreamy-pastel': { id: 'dreamy-pastel', name: 'Dreamy Pastel', bg: '#FCF2F5', panel: '#FFFAFC', accent: '#B87A92', ink: '#382B31', dark: false, grad: 'radial-gradient(circle at 18% 18%, #FFEBF1 0%, #F4ECFA 55%, #EAF2FB 100%)', desc: 'Soft sunrise blush and lavender mist' },
  'dark-romance': { id: 'dark-romance', name: 'Elegant Dark Romance', bg: '#221A1F', panel: '#2E232A', accent: '#D6A87C', ink: '#F7EFE8', dark: true, grad: 'radial-gradient(circle at 50% 24%, #422A37 0%, #241920 68%, #181116 100%)', desc: 'Candlelit plum velvet and champagne gold' },
};

const BACKDROPS = {
  linen: { id: 'linen', name: 'Morning Linen', dark: false, css: 'radial-gradient(circle at 25% 20%, #FFFDF8 0%, #F6F0E6 65%, #ECE3D6 100%)' },
  sunlit: { id: 'sunlit', name: 'Sunlit Window', dark: false, css: 'linear-gradient(125deg, rgba(255,244,214,0.85) 0%, #F7EFE2 45%, #E7DCCA 100%)' },
  candlelit: { id: 'candlelit', name: 'Candlelit Evening', dark: true, css: 'radial-gradient(circle at 50% 40%, #4A323A 0%, #281D22 65%, #1A1317 100%)' },
  herbarium: { id: 'herbarium', name: 'Pressed Herbarium', dark: false, css: 'linear-gradient(180deg, #FBF8F1 0%, #F1E8D9 100%)' },
  cafe: { id: 'cafe', name: 'Soft Sage Café', dark: false, css: 'radial-gradient(circle at 50% 20%, #E7EFE5 0%, #DCE6D9 70%, #CCD8C8 100%)' },
};

const FONTS = {
  dancing: { id: 'dancing', label: 'Dancing Script', css: "'Dancing Script', cursive" },
  caveat: { id: 'caveat', label: 'Caveat', css: "'Caveat', cursive" },
  alex: { id: 'alex', label: 'Alex Brush', css: "'Alex Brush', cursive" },
  cormorant: { id: 'cormorant', label: 'Editorial Italic', css: "'Cormorant Garamond', Georgia, serif", italic: true },
};

const PAPER_TEXTURES = {
  cotton: { id: 'cotton', label: 'Cotton Ivory', bg: '#FFFDF8', border: '#E8DFD2', pattern: 'none' },
  linen: { id: 'linen', label: 'Woven Linen', bg: '#F9F4EB', border: '#E2D8C8', pattern: 'repeating-linear-gradient(45deg, rgba(160,145,120,0.03) 0px, rgba(160,145,120,0.03) 1px, transparent 1px, transparent 6px)' },
  deckle: { id: 'deckle', label: 'Aged Parchment', bg: '#F4E9D6', border: '#D7C5A8', pattern: 'radial-gradient(circle at 20% 20%, rgba(165,130,85,0.08), transparent 65%)' },
  blush: { id: 'blush', label: 'Rose Stationery', bg: '#FCF2F1', border: '#EAD0CD', pattern: 'none' },
  sage: { id: 'sage', label: 'Sage Vellum', bg: '#F2F5F0', border: '#CFD9CC', pattern: 'none' },
};

const CARD_BORDERS = {
  botanical: { id: 'botanical', label: 'Botanical Corner' },
  rose: { id: 'rose', label: 'Watercolor Rose' },
  hairline: { id: 'hairline', label: 'Gold Hairline' },
  none: { id: 'none', label: 'Minimal' },
};

const INK_COLORS = [
  { id: '#2E2A26', label: 'Charcoal' },
  { id: '#5E4B3B', label: 'Sepia' },
  { id: '#475A46', label: 'Forest Sage' },
  { id: '#7C4249', label: 'Rosewood' },
  { id: '#2E3B52', label: 'Fountain Navy' },
  { id: '#8D6E34', label: 'Antique Gold' },
];

const ENVELOPE_COLORS = {
  parchment: { id: 'parchment', name: 'Parchment', body: '#F6EFE3', flap: '#EDE3D2', line: '#D9CCBA', ink: '#3B342D' },
  rose: { id: 'rose', name: 'Dusty Rose', body: '#F2D8D5', flap: '#E7C4C0', line: '#CE9F9B', ink: '#4A2F2F' },
  sage: { id: 'sage', name: 'Sage Leaf', body: '#DFE7DB', flap: '#CFDBC9', line: '#AABBA3', ink: '#2F3B2E' },
  navy: { id: 'navy', name: 'Midnight Navy', body: '#273448', flap: '#1F2A3B', line: '#495A75', ink: '#F4EDE2' },
  champagne: { id: 'champagne', name: 'Champagne', body: '#F4EAD8', flap: '#E9DCC5', line: '#CBB896', ink: '#403425' },
  terracotta: { id: 'terracotta', name: 'Terracotta', body: '#DDB09D', flap: '#CE9A85', line: '#B07B66', ink: '#3B241C' },
};

const SEAL_COLORS = {
  terracotta: { id: 'terracotta', name: 'Terracotta', main: '#C4776B', deep: '#8A443A', ink: '#FCEEEB' },
  burgundy: { id: 'burgundy', name: 'Burgundy', main: '#8F3C4B', deep: '#591D28', ink: '#F7E7EA' },
  gold: { id: 'gold', name: 'Champagne Gold', main: '#D4B370', deep: '#9A7835', ink: '#FFF9E8' },
  sage: { id: 'sage', name: 'Antique Sage', main: '#7B8F78', deep: '#4D5E4A', ink: '#F3F7F1' },
  pearl: { id: 'pearl', name: 'Pearl Ivory', main: '#F2ECE2', deep: '#C9BEA9', ink: '#6F6250' },
  plum: { id: 'plum', name: 'Velvet Plum', main: '#7A546A', deep: '#4C2E40', ink: '#F6ECF1' },
};

const SEAL_EMBLEMS = [
  { id: 'heart', label: 'Heart' },
  { id: 'rose', label: 'Rose' },
  { id: 'moon', label: 'Moon' },
  { id: 'butterfly', label: 'Butterfly' },
  { id: 'star', label: 'Star' },
  { id: 'monogram', label: 'Initials' },
];

const WRAPS = {
  'korean-layered': { id: 'korean-layered', name: 'Korean Layered', style: 'korean', back: '#E8DDD2', inner: '#FBF8F3', front: '#EEE5DA', fold: '#DFD2C3', stroke: '#C6B6A3' },
  'clear-vellum': { id: 'clear-vellum', name: 'Transparent Vellum', style: 'vellum', back: 'rgba(255,253,249,0.48)', inner: 'rgba(255,255,255,0.62)', front: 'rgba(255,253,249,0.44)', fold: 'rgba(244,239,230,0.54)', stroke: 'rgba(196,162,101,0.58)' },
  'kraft-paper': { id: 'kraft-paper', name: 'Kraft Paper', style: 'kraft', back: '#C9A982', inner: '#DFC5A4', front: '#D4B58F', fold: '#B9956C', stroke: '#97744E' },
  'vintage-news': { id: 'vintage-news', name: 'Vintage Newspaper', style: 'news', back: '#DDD5C4', inner: '#EFEAE0', front: '#E4DCCD', fold: '#CBC1AE', stroke: '#9E937F' },
  'luxury-linen': { id: 'luxury-linen', name: 'Textured Luxury', style: 'luxury', back: '#CFC5B9', inner: '#F6F1E9', front: '#DDD4C8', fold: '#C3B8A9', stroke: '#C4A265' },
  'sage-linen': { id: 'sage-linen', name: 'Sage Linen', style: 'linen', back: '#93A48F', inner: '#DCE5D9', front: '#A2B29E', fold: '#81937D', stroke: '#62735E' },
  'dusky-rose-silk': { id: 'dusky-rose-silk', name: 'Dusky Rose Silk', style: 'silk', back: '#CFA4A0', inner: '#F4DFDD', front: '#D9B1AD', fold: '#BC8E8A', stroke: '#996C68' },
  'ivory-satin': { id: 'ivory-satin', name: 'Ivory Satin', style: 'silk', back: '#E5DDD1', inner: '#FFFDF8', front: '#EEE7DC', fold: '#D7CCC0', stroke: '#C4A265' },
};

const RIBBONS = {
  'satin-cream': { id: 'satin-cream', name: 'Satin Cream', main: '#EFE6D5', shade: '#D4C5AA', hi: '#FFFDF7', lace: false },
  'velvet-blush': { id: 'velvet-blush', name: 'Velvet Blush', main: '#CE938E', shade: '#A76A65', hi: '#E6B7B3', lace: false },
  'lace-ivory': { id: 'lace-ivory', name: 'Lace Ribbon', main: '#FAF5EC', shade: '#D9CEBC', hi: '#FFFFFF', lace: true },
  'champagne-silk': { id: 'champagne-silk', name: 'Champagne Silk', main: '#D4B67B', shade: '#AB8D52', hi: '#EBD6A8', lace: false },
  'sage-grosgrain': { id: 'sage-grosgrain', name: 'Sage Grosgrain', main: '#6E826C', shade: '#4D5F4B', hi: '#94A892', lace: false },
  'dusky-silk': { id: 'dusky-silk', name: 'Dusky Rose Silk', main: '#BA7C82', shade: '#8E565B', hi: '#DCA5AA', lace: false },
  'midnight-velvet': { id: 'midnight-velvet', name: 'Midnight Velvet', main: '#4A3945', shade: '#2D212A', hi: '#6D5766', lace: false },
  'twine': { id: 'twine', name: 'Natural Twine', main: '#B6956C', shade: '#8B6D49', hi: '#D4B690', lace: false },
};

const VASES = {
  'clear-cylinder': { id: 'clear-cylinder', name: 'Clear Glass', kind: 'glass', body: 'rgba(222,239,242,0.34)', rim: '#A9C2C7', hi: '#FFFFFF', base: 'rgba(170,198,206,0.48)', shape: 'cylinder' },
  'fluted-glass': { id: 'fluted-glass', name: 'Fluted Crystal', kind: 'glass', body: 'rgba(232,242,246,0.36)', rim: '#B4C9CF', hi: '#FFFFFF', base: 'rgba(182,204,212,0.52)', shape: 'fluted' },
  'amber-glass': { id: 'amber-glass', name: 'Amber Apothecary', kind: 'glass', body: 'rgba(218,162,92,0.38)', rim: '#A36828', hi: '#FCE4B8', base: 'rgba(165,104,40,0.52)', shape: 'bulb' },
  'rose-glass': { id: 'rose-glass', name: 'Rose Glass', kind: 'glass', body: 'rgba(230,174,174,0.36)', rim: '#B67779', hi: '#FFF0F0', base: 'rgba(182,119,121,0.48)', shape: 'bulb' },
  'sage-ceramic': { id: 'sage-ceramic', name: 'Sage Ceramic', kind: 'solid', body: '#9BA997', rim: '#7E8E7A', hi: '#C5D1C1', base: '#6F7F6B', shape: 'urn' },
  'ivory-ceramic': { id: 'ivory-ceramic', name: 'Cream Ceramic', kind: 'solid', body: '#F2ECE2', rim: '#D8CEBE', hi: '#FFFFFF', base: '#C7BBA7', shape: 'urn' },
  'terracotta-pot': { id: 'terracotta-pot', name: 'Warm Terracotta', kind: 'solid', body: '#C77F63', rim: '#A36046', hi: '#DF9F85', base: '#8B4D35', shape: 'pitcher' },
  'porcelain-blue': { id: 'porcelain-blue', name: 'Blue Porcelain', kind: 'solid', body: '#EDF0F4', rim: '#6F88A8', hi: '#FFFFFF', base: '#5A7394', shape: 'urn', pattern: 'blue' },
  'antique-brass': { id: 'antique-brass', name: 'Antique Brass', kind: 'solid', body: '#C7A668', rim: '#9C7C40', hi: '#EAD39D', base: '#7E622E', shape: 'fluted' },
  'blush-matte': { id: 'blush-matte', name: 'Blush Matte', kind: 'solid', body: '#DFB6B2', rim: '#C2928E', hi: '#F5DBD8', base: '#A97A76', shape: 'cylinder' },
  'charcoal-stone': { id: 'charcoal-stone', name: 'Charcoal Stone', kind: 'solid', body: '#4E4A47', rim: '#383431', hi: '#736D68', base: '#2D2927', shape: 'bulb' },
  'woven-rattan': { id: 'woven-rattan', name: 'Woven Rattan', kind: 'solid', body: '#C4A072', rim: '#9B784E', hi: '#DEC199', base: '#82633E', shape: 'pitcher', pattern: 'weave' },
};

const COMPANION_GIFTS = [
  { id: 'macarons', name: 'Macaron Box', emoji: '🧁', meaning: 'Sweet little joy' },
  { id: 'teacup', name: 'Warm Teacup', emoji: '🍵', meaning: 'Slow peaceful mornings' },
  { id: 'candle', name: 'Scented Candle', emoji: '🕯️', meaning: 'Cozy evening glow' },
  { id: 'polaroid', name: 'Mini Polaroid', emoji: '📷', meaning: 'Favorite memory' },
  { id: 'book', name: 'Ribbon Book', emoji: '📖', meaning: 'Stories to treasure' },
  { id: 'teddy', name: 'Plush Bear', emoji: '🧸', meaning: 'A warm hug' },
  { id: 'cloche', name: 'Rose Cloche', emoji: '🌹', meaning: 'Timeless affection' },
];

const MOOD_FILTERS = [
  { id: 'all', label: 'All Feelings', ids: [] },
  { id: 'love', label: 'Deep Love', ids: ['velvet-crimson-rose', 'blush-garden-rose', 'blush-silk-peony', 'pink-camellia'] },
  { id: 'thanks', label: 'Thank You', ids: ['hydrangea-blush', 'peach-juliet-rose', 'cream-ranunculus', 'pink-carnation'] },
  { id: 'joy', label: 'Pure Joy', ids: ['coral-charm-peony', 'golden-sunflower', 'chamomile-daisy', 'cherry-blossom'] },
  { id: 'calm', label: 'Peace & Calm', ids: ['lavender-sprig', 'jasmine-vine', 'olive-branch', 'french-white-tulip'] },
  { id: 'fresh', label: 'Fresh Start', ids: ['tulip-blush', 'white-magnolia', 'white-orchid', 'lily-of-valley'] },
  { id: 'miss', label: 'Missing You', ids: ['forget-me-not', 'lavender-rose', 'cherry-blossom', 'white-astilbe'] },
];

const BIRTH_MONTHS = [
  { m: 'Jan', full: 'January', flower: 'pink-carnation', meaning: 'Warm, loyal love' },
  { m: 'Feb', full: 'February', flower: 'lavender-rose', meaning: 'Quiet magic & wonder' },
  { m: 'Mar', full: 'March', flower: 'butter-daffodil', meaning: 'Bright new hope' },
  { m: 'Apr', full: 'April', flower: 'chamomile-daisy', meaning: 'Pure, happy heart' },
  { m: 'May', full: 'May', flower: 'lily-of-valley', meaning: 'Sweet happiness returns' },
  { m: 'Jun', full: 'June', flower: 'blush-garden-rose', meaning: 'So glad you exist' },
  { m: 'Jul', full: 'July', flower: 'delphinium-sky', meaning: 'Open, kind heart' },
  { m: 'Aug', full: 'August', flower: 'golden-sunflower', meaning: 'My sunshine' },
  { m: 'Sep', full: 'September', flower: 'forget-me-not', meaning: 'Never forget me' },
  { m: 'Oct', full: 'October', flower: 'marigold-warm', meaning: 'Warm glowing soul' },
  { m: 'Nov', full: 'November', flower: 'cream-chrysanthemum', meaning: 'Deep, steady joy' },
  { m: 'Dec', full: 'December', flower: 'white-narcissus', meaning: 'Sweet winter wishes' },
];

// ============================================================================
// 6. PAINTED WATERCOLOR BOTANICAL ARTWORK ENGINE
// ============================================================================
function wcJitter(seed, idx, amp = 1.4) {
  return Math.sin(seed * 12.9898 + idx * 78.233) * amp;
}

function renderWatercolorStem(x1 = 55, y1 = 178, cx = 55, cy = 118, x2 = 55, y2 = 52, col = '#5A7355', leafCount = 2) {
  return (
    <g>
      <path d={`M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`} fill="none" stroke={col} strokeWidth="3.2" strokeLinecap="round" opacity="0.92" />
      <path d={`M${x1} ${y1} Q${cx - 2} ${cy} ${x2 - 1} ${y2}`} fill="none" stroke="#89A282" strokeWidth="1" strokeLinecap="round" opacity="0.55" />
      {leafCount >= 1 && (
        <g transform={`translate(${(x1 + x2) / 2 - 4}, ${(y1 + y2) / 2 + 12}) rotate(-38)`}>
          <path d="M0 0 C-10 -6, -18 -2, -24 6 C-15 10, -5 8, 0 0 Z" fill="#6D8666" opacity="0.88" />
          <path d="M-2 0 L-21 5" stroke="#4D6348" strokeWidth="0.8" opacity="0.55" fill="none" />
        </g>
      )}
      {leafCount >= 2 && (
        <g transform={`translate(${(x1 + x2) / 2 + 4}, ${(y1 + y2) / 2 + 2}) rotate(34)`}>
          <path d="M0 0 C10 -7, 19 -3, 25 5 C15 11, 5 8, 0 0 Z" fill="#7D9676" opacity="0.86" />
          <path d="M2 0 L22 4" stroke="#4D6348" strokeWidth="0.8" opacity="0.55" fill="none" />
        </g>
      )}
    </g>
  );
}

function renderWatercolorRose(uid, c, variant = 'garden') {
  const gOuter = `rg-o-${uid}`, gMid = `rg-m-${uid}`, gCore = `rg-c-${uid}`;
  const petalCount = variant === 'peony' ? 11 : variant === 'ranunculus' ? 14 : 9;
  const cx = 55, cy = 48;
  const ring = (n, rad, ry, fill, rotOff, stroke, op = 0.92, ruff = 1.6) =>
    Array.from({ length: n }).map((_, i) => {
      const a = (i * 360) / n + rotOff + wcJitter(i, 3, 4);
      const rj = rad + wcJitter(i, 7, ruff);
      return (
        <g key={i} transform={`rotate(${a} ${cx} ${cy})`}>
          <path
            d={`M${cx} ${cy} C${cx - rj * 0.72} ${cy - ry * 0.55}, ${cx - rj * 0.62} ${cy - ry * 1.12}, ${cx} ${cy - ry} C${cx + rj * 0.64} ${cy - ry * 1.14}, ${cx + rj * 0.72} ${cy - ry * 0.5}, ${cx} ${cy} Z`}
            fill={fill} stroke={stroke} strokeWidth="0.55" opacity={op}
          />
          <path d={`M${cx} ${cy - 4} Q${cx + wcJitter(i, 2, 2)} ${cy - ry * 0.55} ${cx} ${cy - ry * 0.85}`} stroke={c.deep} strokeWidth="0.4" opacity="0.24" fill="none" />
        </g>
      );
    });
  return (
    <svg key={uid} viewBox="0 0 110 185" className="w-full h-full overflow-visible">
      <defs>
        <radialGradient id={gOuter} cx="45%" cy="35%" r="75%">
          <stop offset="0%" stopColor={c.mid} />
          <stop offset="72%" stopColor={c.outer} />
          <stop offset="100%" stopColor={c.deep} stopOpacity="0.65" />
        </radialGradient>
        <radialGradient id={gMid} cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor={c.deep} stopOpacity="0.88" />
          <stop offset="65%" stopColor={c.mid} />
          <stop offset="100%" stopColor={c.outer} />
        </radialGradient>
        <radialGradient id={gCore} cx="45%" cy="40%" r="72%">
          <stop offset="0%" stopColor={c.core} />
          <stop offset="65%" stopColor={c.deep} />
          <stop offset="100%" stopColor={c.mid} />
        </radialGradient>
      </defs>
      {renderWatercolorStem(55, 180, 56, 118, 55, 58, '#5A7355', 2)}
      <ellipse cx={cx} cy={cy + 3} rx="29" ry="26" fill={c.deep} opacity="0.16" />
      {ring(petalCount, variant === 'peony' ? 28 : 24, variant === 'peony' ? 30 : 26, `url(#${gOuter})`, 0, c.deep, 0.88, 2.2)}
      {ring(Math.max(6, petalCount - 2), variant === 'peony' ? 20 : 17, variant === 'peony' ? 22 : 19, `url(#${gMid})`, 22, c.deep, 0.94, 1.5)}
      {ring(5, 11, 13, `url(#${gCore})`, 40, c.core, 0.96, 0.9)}
      <path d={`M${cx - 5} ${cy - 2} C${cx - 6} ${cy - 8}, ${cx + 6} ${cy - 8}, ${cx + 5} ${cy - 1} C${cx + 4} ${cy + 4}, ${cx - 4} ${cy + 4}, ${cx - 3} ${cy - 2}`} fill={c.core} opacity="0.85" />
      <circle cx={cx - 1} cy={cy - 2} r="1.3" fill="#F6E4A8" opacity="0.7" />
      <circle cx={cx + 2} cy={cy - 1} r="1" fill="#F6E4A8" opacity="0.65" />
    </svg>
  );
}

function renderWatercolorTulip(uid, c) {
  const g1 = `tl-1-${uid}`, g2 = `tl-2-${uid}`;
  return (
    <svg key={uid} viewBox="0 0 110 185" className="w-full h-full overflow-visible">
      <defs>
        <linearGradient id={g1} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={c.outer} />
          <stop offset="60%" stopColor={c.mid} />
          <stop offset="100%" stopColor={c.deep} />
        </linearGradient>
        <linearGradient id={g2} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={c.outer} stopOpacity="0.96" />
          <stop offset="100%" stopColor={c.deep} stopOpacity="0.88" />
        </linearGradient>
      </defs>
      <path d="M55 180 Q53 120 55 68" stroke="#627C5D" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M53 142 C34 114, 24 88, 30 62 C38 82, 46 106, 54 134 Z" fill="#6F8C69" opacity="0.86" />
      <path d="M57 132 C74 106, 82 82, 76 58 C69 78, 62 100, 56 126 Z" fill="#7D9A76" opacity="0.84" />
      <path d="M55 76 C34 74, 28 46, 36 22 C44 28, 51 42, 55 76 Z" fill={`url(#${g2})`} stroke={c.deep} strokeWidth="0.5" opacity="0.92" />
      <path d="M55 76 C76 74, 82 46, 74 22 C66 28, 59 42, 55 76 Z" fill={`url(#${g2})`} stroke={c.deep} strokeWidth="0.5" opacity="0.92" />
      <path d="M55 78 C39 74, 38 40, 55 16 C72 40, 71 74, 55 78 Z" fill={`url(#${g1})`} stroke={c.deep} strokeWidth="0.6" />
      <path d="M55 24 Q55 50 55 74 M46 34 Q49 54 53 74 M64 34 Q61 54 57 74" stroke={c.deep} strokeWidth="0.45" opacity="0.28" fill="none" />
    </svg>
  );
}

function renderWatercolorLily(uid, c, variant = 'stargazer') {
  const g = `li-${uid}`;
  const cx = 55, cy = 50;
  return (
    <svg key={uid} viewBox="0 0 110 185" className="w-full h-full overflow-visible">
      <defs>
        <radialGradient id={g} cx="50%" cy="80%" r="85%">
          <stop offset="0%" stopColor={variant === 'orchid' ? c.core : c.deep} />
          <stop offset="45%" stopColor={c.mid} />
          <stop offset="100%" stopColor={c.outer} />
        </radialGradient>
      </defs>
      {renderWatercolorStem(55, 180, 52, 118, 55, 58, '#536D4E', 2)}
      {Array.from({ length: variant === 'orchid' ? 5 : 6 }).map((_, i) => {
        const a = (i * 360) / (variant === 'orchid' ? 5 : 6) - 90;
        const w = variant === 'orchid' ? 16 : 12;
        const len = variant === 'orchid' ? 30 : 34;
        return (
          <g key={i} transform={`rotate(${a} ${cx} ${cy})`}>
            <path
              d={`M${cx} ${cy} C${cx - w} ${cy - len * 0.35}, ${cx - w * 0.9} ${cy - len * 0.9}, ${cx} ${cy - len} C${cx + w * 0.9} ${cy - len * 0.9}, ${cx + w} ${cy - len * 0.35}, ${cx} ${cy} Z`}
              fill={`url(#${g})`} stroke={c.deep} strokeWidth="0.5" opacity="0.94"
            />
            <path d={`M${cx} ${cy - 3} L${cx} ${cy - len * 0.84}`} stroke={c.deep} strokeWidth="0.45" opacity="0.32" />
            {variant === 'stargazer' && (
              <>
                <circle cx={cx - 3} cy={cy - 12} r="1" fill={c.core} opacity="0.65" />
                <circle cx={cx + 3} cy={cy - 16} r="0.9" fill={c.core} opacity="0.65" />
                <circle cx={cx - 1} cy={cy - 20} r="0.8" fill={c.core} opacity="0.55" />
              </>
            )}
          </g>
        );
      })}
      {variant === 'orchid' ? (
        <path d={`M${cx - 8} ${cy + 2} C${cx - 10} ${cy + 15}, ${cx + 10} ${cy + 15}, ${cx + 8} ${cy + 2} C${cx + 4} ${cy - 4}, ${cx - 4} ${cy - 4}, ${cx - 8} ${cy + 2} Z`} fill={c.core} opacity="0.88" />
      ) : (
        <g>
          {[-10, -4, 4, 10].map((dx, i) => (
            <g key={i}>
              <path d={`M${cx} ${cy} Q${cx + dx * 0.6} ${cy - 8} ${cx + dx} ${cy - 15}`} stroke="#B6C482" strokeWidth="1" fill="none" />
              <ellipse cx={cx + dx} cy={cy - 15} rx="2.2" ry="1.2" fill="#B66B36" transform={`rotate(${dx * 3} ${cx + dx} ${cy - 15})`} />
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}

function renderWatercolorDaisy(uid, c, centerCol = '#C8922F', petals = 12) {
  const cx = 55, cy = 48;
  return (
    <svg key={uid} viewBox="0 0 110 185" className="w-full h-full overflow-visible">
      {renderWatercolorStem(55, 180, 56, 120, 55, 58, '#5E7858', 2)}
      {Array.from({ length: petals }).map((_, i) => {
        const a = (i * 360) / petals + wcJitter(i, 5, 4);
        const len = 26 + wcJitter(i, 11, 2.5);
        return (
          <g key={i} transform={`rotate(${a} ${cx} ${cy})`}>
            <path d={`M${cx} ${cy} C${cx - 6} ${cy - len * 0.45}, ${cx - 5.5} ${cy - len * 0.96}, ${cx} ${cy - len} C${cx + 5.5} ${cy - len * 0.96}, ${cx + 6} ${cy - len * 0.45}, ${cx} ${cy} Z`} fill={c.outer} stroke={c.deep} strokeWidth="0.45" opacity="0.95" />
            <path d={`M${cx} ${cy - 4} L${cx} ${cy - len * 0.78}`} stroke={c.mid} strokeWidth="0.5" opacity="0.45" />
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={petals >= 16 ? 12 : 8.5} fill={centerCol} />
      <circle cx={cx - 1.5} cy={cy - 1.5} r={petals >= 16 ? 8 : 5.2} fill="#E6B856" opacity="0.7" />
      {Array.from({ length: 14 }).map((_, i) => {
        const a = i * 2.39996;
        const r = Math.sqrt(i) * (petals >= 16 ? 2.5 : 1.7);
        return <circle key={i} cx={cx + Math.cos(a) * r} cy={cy + Math.sin(a) * r} r="0.9" fill="#5E4016" opacity="0.55" />;
      })}
    </svg>
  );
}

function renderWatercolorHydrangea(uid, c) {
  const florets = [
    [55, 30], [38, 38], [72, 38], [48, 48], [64, 48], [32, 54], [78, 54],
    [42, 62], [56, 62], [70, 62], [55, 72], [46, 36], [62, 34],
  ];
  return (
    <svg key={uid} viewBox="0 0 110 185" className="w-full h-full overflow-visible">
      {renderWatercolorStem(55, 180, 54, 125, 55, 68, '#536D4E', 2)}
      <circle cx="55" cy="50" r="30" fill={c.mid} opacity="0.32" />
      {florets.map(([fx, fy], idx) => (
        <g key={idx} transform={`translate(${fx}, ${fy}) rotate(${idx * 17})`}>
          {[0, 90, 180, 270].map((a) => (
            <ellipse key={a} cx="0" cy="-6" rx="5.5" ry="6.2" fill={idx % 2 === 0 ? c.outer : c.mid} stroke={c.deep} strokeWidth="0.4" opacity="0.92" transform={`rotate(${a})`} />
          ))}
          <circle cx="0" cy="0" r="1.8" fill={c.core} opacity="0.7" />
        </g>
      ))}
    </svg>
  );
}

function renderWatercolorAnemone(uid, c) {
  const cx = 55, cy = 48;
  return (
    <svg key={uid} viewBox="0 0 110 185" className="w-full h-full overflow-visible">
      {renderWatercolorStem(55, 180, 54, 120, 55, 58, '#587153', 2)}
      {Array.from({ length: 8 }).map((_, i) => {
        const a = i * 45 + wcJitter(i, 2, 5);
        return (
          <g key={i} transform={`rotate(${a} ${cx} ${cy})`}>
            <path d={`M${cx} ${cy} C${cx - 14} ${cy - 12}, ${cx - 15} ${cy - 28}, ${cx} ${cy - 30} C${cx + 15} ${cy - 28}, ${cx + 14} ${cy - 12}, ${cx} ${cy} Z`} fill={i % 2 === 0 ? c.outer : c.mid} stroke={c.deep} strokeWidth="0.5" opacity="0.92" />
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r="9" fill="#2A2431" />
      {Array.from({ length: 14 }).map((_, i) => {
        const a = (i * Math.PI * 2) / 14;
        return <circle key={i} cx={cx + Math.cos(a) * 11.5} cy={cy + Math.sin(a) * 11.5} r="1.5" fill="#43384F" />;
      })}
      <circle cx={cx - 2} cy={cy - 2} r="2.2" fill="#5D516B" opacity="0.6" />
    </svg>
  );
}

function renderWatercolorSprigFlower(uid, c, style = 'lavender') {
  return (
    <svg key={uid} viewBox="0 0 110 185" className="w-full h-full overflow-visible">
      <path d="M55 180 Q50 118 55 24" stroke="#647B5E" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      {style === 'lavender' && Array.from({ length: 14 }).map((_, i) => {
        const y = 30 + i * 5.6;
        const side = i % 2 === 0 ? -1 : 1;
        return (
          <ellipse key={i} cx={55 + side * (5 + (i % 3) * 1.4)} cy={y} rx="4.2" ry="6.2" fill={i % 2 === 0 ? c.mid : c.deep} opacity="0.92" transform={`rotate(${side * 22} ${55 + side * 5} ${y})`} />
        );
      })}
      {style === 'cherry' && (
        <g>
          <path d="M55 110 Q38 82 28 50 M55 96 Q74 72 82 42" stroke="#6A5048" strokeWidth="2" fill="none" strokeLinecap="round" />
          {[[55, 28], [32, 48], [76, 44], [46, 60], [68, 66], [38, 76]].map(([bx, by], i) => (
            <g key={i} transform={`translate(${bx}, ${by}) scale(${i < 3 ? 1 : 0.85})`}>
              {[0, 72, 144, 216, 288].map((a) => (
                <path key={a} d="M0 0 C-6 -4, -7 -13, 0 -14 C7 -13, 6 -4, 0 0 Z" fill={c.outer} stroke={c.mid} strokeWidth="0.4" opacity="0.94" transform={`rotate(${a})`} />
              ))}
              <circle cx="0" cy="0" r="2.2" fill={c.deep} opacity="0.7" />
            </g>
          ))}
        </g>
      )}
      {style === 'bell' && Array.from({ length: 6 }).map((_, i) => {
        const y = 38 + i * 13;
        const side = i % 2 === 0 ? 1 : -1;
        return (
          <g key={i} transform={`translate(${55 + side * 12}, ${y})`}>
            <path d="M-12 -5 Q-6 -9 0 0" stroke="#6A8565" strokeWidth="1" fill="none" />
            <path d="M-5 0 C-6 6, -7 10, 0 11 C7 10, 6 6, 5 0 Z" fill={c.outer} stroke={c.deep} strokeWidth="0.5" />
          </g>
        );
      })}
      {style === 'cluster' && [[55, 26], [38, 42], [72, 42], [44, 60], [66, 62], [55, 48], [32, 62], [78, 58]].map(([bx, by], i) => (
        <g key={i} transform={`translate(${bx}, ${by})`}>
          {[0, 72, 144, 216, 288].map((a) => (
            <circle key={a} cx="0" cy="-4.5" r="3.8" fill={i % 2 === 0 ? c.outer : c.mid} stroke={c.deep} strokeWidth="0.3" opacity="0.95" transform={`rotate(${a})`} />
          ))}
          <circle cx="0" cy="0" r="2" fill={style === 'cluster' ? '#F2D277' : c.core} />
        </g>
      ))}
    </svg>
  );
}

function renderWatercolorGreenery(col1, col2, accent = null, shape = 'oval') {
  const leafPts = shape === 'fern'
    ? Array.from({ length: 12 }, (_, i) => [55, 134 - i * 9, 26 - i * 1.4])
    : shape === 'dusty'
      ? [[42, 118], [68, 114], [38, 92], [72, 86], [42, 66], [68, 60], [55, 38]]
      : [[42, 126], [68, 118], [38, 98], [72, 90], [40, 70], [70, 62], [45, 44], [65, 38], [55, 26]];
  return (
    <svg viewBox="0 0 110 185" className="w-full h-full overflow-visible">
      <path d="M55 180 Q52 110 55 24" stroke={col2} strokeWidth="2.4" fill="none" strokeLinecap="round" opacity="0.88" />
      {shape === 'fern' ? leafPts.map(([x, y, w], i) => (
        <g key={i}>
          <path d={`M${x} ${y} C${x - w * 0.6} ${y - 4}, ${x - w} ${y - 10}, ${x - w} ${y - 6} C${x - w * 0.5} ${y + 1}, ${x - 4} ${y + 2}, ${x} ${y} Z`} fill={col1} opacity="0.9" />
          <path d={`M${x} ${y} C${x + w * 0.6} ${y - 4}, ${x + w} ${y - 10}, ${x + w} ${y - 6} C${x + w * 0.5} ${y + 1}, ${x + 4} ${y + 2}, ${x} ${y} Z`} fill={col2} opacity="0.84" />
        </g>
      )) : shape === 'babys' ? (
        <g>
          <path d="M55 128 Q34 92 28 52 M55 112 Q78 82 82 44 M55 96 Q44 64 46 32" stroke={col2} strokeWidth="1.2" fill="none" />
          {[[28, 52], [38, 66], [24, 68], [46, 32], [58, 38], [50, 48], [82, 44], [74, 58], [86, 60], [66, 66], [42, 82], [68, 82], [56, 26]].map(([bx, by], i) => (
            <g key={i}>
              <circle cx={bx} cy={by} r={i % 3 === 0 ? 5.2 : 4} fill="#FFFFFF" opacity="0.95" />
              <circle cx={bx} cy={by} r="1.4" fill="#F2EAD8" opacity="0.8" />
            </g>
          ))}
        </g>
      ) : shape === 'bunny' ? (
        <g>
          {[[38, 54], [55, 34], [72, 56]].map(([bx, by], i) => (
            <g key={i}>
              <path d={`M55 178 Q${(55 + bx) / 2} 112 ${bx} ${by + 16}`} stroke="#C7B69B" strokeWidth="1.8" fill="none" />
              <ellipse cx={bx} cy={by} rx="8.5" ry="18" fill="#EFE4D3" stroke="#D5C4AC" strokeWidth="0.6" transform={`rotate(${i === 0 ? -18 : i === 2 ? 18 : 0} ${bx} ${by})`} />
            </g>
          ))}
        </g>
      ) : leafPts.map(([lx, ly], i) => {
        const side = lx < 55 ? -1 : lx > 55 ? 1 : 0;
        const rot = side === -1 ? -34 : side === 1 ? 34 : 0;
        return (
          <g key={i} transform={`translate(${lx}, ${ly}) rotate(${rot})`}>
            {shape === 'round' ? (
              <circle cx="0" cy="0" r="10.5" fill={i % 2 === 0 ? col1 : col2} opacity="0.88" />
            ) : (
              <ellipse cx="0" cy="0" rx={shape === 'narrow' ? 5.5 : 8.5} ry={shape === 'narrow' ? 14 : 11.5} fill={i % 2 === 0 ? col1 : col2} opacity="0.88" />
            )}
            <path d="M0 6 L0 -6" stroke={col2} strokeWidth="0.6" opacity="0.45" />
          </g>
        );
      })}
      {accent && [[40, 82], [68, 70], [48, 48], [62, 52]].map(([ax, ay], i) => (
        <circle key={i} cx={ax} cy={ay} r="3.4" fill={accent} opacity="0.92" />
      ))}
    </svg>
  );
}

// ============================================================================
// 7. COMPLETE BOTANICAL & DECORATIONS REGISTRY (35 Flowers + 12 Greenery + 48 Decor)
// ============================================================================
const BOTANICAL_REGISTRY = {
  'coral-charm-peony': {
    id: 'coral-charm-peony', name: 'Coral Charm Peony', tab: 'Flowers', category: 'Peonies',
    defaultColor: 'coral', meaning: 'Big joy, warm pride',
    description: 'For the moments you never want to forget.', defaultScale: 1.12, pivotY: 0.92,
    render: (uid, col) => renderWatercolorRose(uid, resolveColor('coral', col), 'peony'),
  },
  'blush-silk-peony': {
    id: 'blush-silk-peony', name: 'Blush Silk Peony', tab: 'Flowers', category: 'Peonies',
    defaultColor: 'blush', meaning: 'Sweetest wish for you',
    description: 'Soft layered petals full of gentle hope.', defaultScale: 1.12, pivotY: 0.92,
    render: (uid, col) => renderWatercolorRose(uid, resolveColor('blush', col), 'peony'),
  },
  'ivory-peony': {
    id: 'ivory-peony', name: 'Ivory Cloud Peony', tab: 'Flowers', category: 'Peonies',
    defaultColor: 'ivory', meaning: 'Calm, pure grace',
    description: 'Quiet cream blooms that feel like peace.', defaultScale: 1.1, pivotY: 0.92,
    render: (uid, col) => renderWatercolorRose(uid, resolveColor('ivory', col), 'peony'),
  },
  'blush-garden-rose': {
    id: 'blush-garden-rose', name: 'Blush Garden Rose', tab: 'Flowers', category: 'Roses',
    defaultColor: 'blush', meaning: 'So glad you exist',
    description: 'Soft, quiet love that says thank you.', defaultScale: 1.06, pivotY: 0.92,
    render: (uid, col) => renderWatercolorRose(uid, resolveColor('blush', col), 'garden'),
  },
  'velvet-crimson-rose': {
    id: 'velvet-crimson-rose', name: 'Velvet Crimson Rose', tab: 'Flowers', category: 'Roses',
    defaultColor: 'crimson', meaning: 'Only you',
    description: 'Deep red petals for a love that runs deep.', defaultScale: 1.06, pivotY: 0.92,
    render: (uid, col) => renderWatercolorRose(uid, resolveColor('crimson', col), 'garden'),
  },
  'ivory-david-rose': {
    id: 'ivory-david-rose', name: 'Ivory Garden Rose', tab: 'Flowers', category: 'Roses',
    defaultColor: 'ivory', meaning: 'Always honest, always yours',
    description: 'Timeless cream swirls for steady love.', defaultScale: 1.05, pivotY: 0.92,
    render: (uid, col) => renderWatercolorRose(uid, resolveColor('ivory', col), 'garden'),
  },
  'peach-juliet-rose': {
    id: 'peach-juliet-rose', name: 'Peach Juliet Rose', tab: 'Flowers', category: 'Roses',
    defaultColor: 'peach', meaning: 'Grateful for every day',
    description: 'Warm sunlit peach that says you matter.', defaultScale: 1.06, pivotY: 0.92,
    render: (uid, col) => renderWatercolorRose(uid, resolveColor('peach', col), 'garden'),
  },
  'lavender-rose': {
    id: 'lavender-rose', name: 'Lavender Rose', tab: 'Flowers', category: 'Roses',
    defaultColor: 'lavender', meaning: 'Quiet magic & wonder',
    description: 'Dreamy lilac blooms for rare souls.', defaultScale: 1.04, pivotY: 0.92,
    render: (uid, col) => renderWatercolorRose(uid, resolveColor('lavender', col), 'garden'),
  },
  'burgundy-rose': {
    id: 'burgundy-rose', name: 'Burgundy Rose', tab: 'Flowers', category: 'Roses',
    defaultColor: 'burgundy', meaning: 'Unspoken devotion',
    description: 'Rich velvet red for feelings deeper than words.', defaultScale: 1.05, pivotY: 0.92,
    render: (uid, col) => renderWatercolorRose(uid, resolveColor('burgundy', col), 'garden'),
  },
  'cream-ranunculus': {
    id: 'cream-ranunculus', name: 'Cream Ranunculus', tab: 'Flowers', category: 'Peonies',
    defaultColor: 'ivory', meaning: 'You light up the room',
    description: 'Paper-thin swirls full of gentle warmth.', defaultScale: 0.98, pivotY: 0.92,
    render: (uid, col) => renderWatercolorRose(uid, resolveColor('ivory', col), 'ranunculus'),
  },
  'apricot-ranunculus': {
    id: 'apricot-ranunculus', name: 'Apricot Ranunculus', tab: 'Flowers', category: 'Peonies',
    defaultColor: 'apricot', meaning: 'Warmth in your hands',
    description: 'Glowing sunset rings that lift any day.', defaultScale: 0.98, pivotY: 0.92,
    render: (uid, col) => renderWatercolorRose(uid, resolveColor('apricot', col), 'ranunculus'),
  },
  'tulip-blush': {
    id: 'tulip-blush', name: 'Blush Tulip', tab: 'Flowers', category: 'Tulips',
    defaultColor: 'sakura', meaning: 'A gentle fresh start',
    description: 'Soft cupped petals wishing you well.', defaultScale: 1.04, pivotY: 0.94,
    render: (uid, col) => renderWatercolorTulip(uid, resolveColor('sakura', col)),
  },
  'french-white-tulip': {
    id: 'french-white-tulip', name: 'French White Tulip', tab: 'Flowers', category: 'Tulips',
    defaultColor: 'white', meaning: 'Peace between us',
    description: 'Clean white elegance for forgiveness and calm.', defaultScale: 1.04, pivotY: 0.94,
    render: (uid, col) => renderWatercolorTulip(uid, resolveColor('white', col)),
  },
  'butter-daffodil': {
    id: 'butter-daffodil', name: 'Butter Tulip', tab: 'Flowers', category: 'Tulips',
    defaultColor: 'butter', meaning: 'Bright new hope',
    description: 'Early spring gold promising better days.', defaultScale: 1.02, pivotY: 0.94,
    render: (uid, col) => renderWatercolorTulip(uid, resolveColor('butter', col)),
  },
  'golden-sunflower': {
    id: 'golden-sunflower', name: 'Golden Sunflower', tab: 'Flowers', category: 'Wildflowers',
    defaultColor: 'butter', meaning: 'My sunshine',
    description: 'Turns toward you, every single day.', defaultScale: 1.12, pivotY: 0.92,
    render: (uid, col) => renderWatercolorDaisy(uid, resolveColor('butter', col), '#593A1A', 16),
  },
  'stargazer-lily': {
    id: 'stargazer-lily', name: 'Stargazer Lily', tab: 'Flowers', category: 'Lilies',
    defaultColor: 'sakura', meaning: 'Dream big, shine bright',
    description: 'Starry petals cheering for your future.', defaultScale: 1.1, pivotY: 0.92,
    render: (uid, col) => renderWatercolorLily(uid, resolveColor('sakura', col), 'stargazer'),
  },
  'white-orchid': {
    id: 'white-orchid', name: 'White Orchid', tab: 'Flowers', category: 'Lilies',
    defaultColor: 'ivory', meaning: 'Rare and cherished',
    description: 'Graceful blooms for someone one of a kind.', defaultScale: 1.05, pivotY: 0.92,
    render: (uid, col) => renderWatercolorLily(uid, resolveColor('ivory', col), 'orchid'),
  },
  'white-magnolia': {
    id: 'white-magnolia', name: 'White Magnolia', tab: 'Flowers', category: 'Lilies',
    defaultColor: 'ivory', meaning: 'Gentle and brave',
    description: 'Soft cream petals with quiet strength.', defaultScale: 1.1, pivotY: 0.92,
    render: (uid, col) => renderWatercolorLily(uid, resolveColor('ivory', col), 'stargazer'),
  },
  'white-narcissus': {
    id: 'white-narcissus', name: 'Winter Narcissus', tab: 'Flowers', category: 'Lilies',
    defaultColor: 'white', meaning: 'Sweet winter wishes',
    description: 'Bright calm blooms for dark December nights.', defaultScale: 0.96, pivotY: 0.92,
    render: (uid, col) => renderWatercolorDaisy(uid, resolveColor('white', col), '#C8922F', 6),
  },
  'hydrangea-blush': {
    id: 'hydrangea-blush', name: 'Blush Hydrangea', tab: 'Flowers', category: 'Wildflowers',
    defaultColor: 'blush', meaning: 'Thank you, truly',
    description: 'Full of feelings words cannot hold.', defaultScale: 1.14, pivotY: 0.92,
    render: (uid, col) => renderWatercolorHydrangea(uid, resolveColor('blush', col)),
  },
  'dusty-carnation': {
    id: 'dusty-carnation', name: 'Dusty Carnation', tab: 'Flowers', category: 'Peonies',
    defaultColor: 'dusty', meaning: 'Here for you always',
    description: 'Ruffled petals carrying steady devotion.', defaultScale: 0.98, pivotY: 0.92,
    render: (uid, col) => renderWatercolorRose(uid, resolveColor('dusty', col), 'ranunculus'),
  },
  'pink-carnation': {
    id: 'pink-carnation', name: 'Pink Carnation', tab: 'Flowers', category: 'Peonies',
    defaultColor: 'sakura', meaning: 'Warm, loyal love',
    description: 'A classic bloom that never forgets kindness.', defaultScale: 0.98, pivotY: 0.92,
    render: (uid, col) => renderWatercolorRose(uid, resolveColor('sakura', col), 'ranunculus'),
  },
  'pink-camellia': {
    id: 'pink-camellia', name: 'Pink Camellia', tab: 'Flowers', category: 'Roses',
    defaultColor: 'sakura', meaning: 'I miss you deeply',
    description: 'Tidy blush swirls thinking of you.', defaultScale: 1.0, pivotY: 0.92,
    render: (uid, col) => renderWatercolorRose(uid, resolveColor('sakura', col), 'garden'),
  },
  'cafe-au-lait-dahlia': {
    id: 'cafe-au-lait-dahlia', name: 'Café Dahlia', tab: 'Flowers', category: 'Peonies',
    defaultColor: 'peach', meaning: 'Strength with softness',
    description: 'Rich creamy blush petals full of grace.', defaultScale: 1.12, pivotY: 0.92,
    render: (uid, col) => renderWatercolorRose(uid, resolveColor('peach', col), 'peony'),
  },
  'chamomile-daisy': {
    id: 'chamomile-daisy', name: 'Chamomile Daisy', tab: 'Flowers', category: 'Wildflowers',
    defaultColor: 'white', meaning: 'Pure, happy heart',
    description: 'Simple sunlit petals for easy smiles.', defaultScale: 0.96, pivotY: 0.92,
    render: (uid, col) => renderWatercolorDaisy(uid, resolveColor('white', col), '#D4A13A', 12),
  },
  'marigold-warm': {
    id: 'marigold-warm', name: 'Warm Marigold', tab: 'Flowers', category: 'Wildflowers',
    defaultColor: 'apricot', meaning: 'Warm glowing soul',
    description: 'Golden comfort for autumn hearts.', defaultScale: 0.98, pivotY: 0.92,
    render: (uid, col) => renderWatercolorRose(uid, resolveColor('apricot', col), 'ranunculus'),
  },
  'cream-chrysanthemum': {
    id: 'cream-chrysanthemum', name: 'Cream Mum', tab: 'Flowers', category: 'Wildflowers',
    defaultColor: 'ivory', meaning: 'Deep, steady joy',
    description: 'Layered cream petals wishing long happiness.', defaultScale: 1.0, pivotY: 0.92,
    render: (uid, col) => renderWatercolorRose(uid, resolveColor('ivory', col), 'peony'),
  },
  'lavender-sprig': {
    id: 'lavender-sprig', name: 'French Lavender', tab: 'Flowers', category: 'Wildflowers',
    defaultColor: 'lavender', meaning: 'Peace for your soul',
    description: 'Calming violet stems for quiet rest.', defaultScale: 1.06, pivotY: 0.94,
    render: (uid, col) => renderWatercolorSprigFlower(uid, resolveColor('lavender', col), 'lavender'),
  },
  'cherry-blossom': {
    id: 'cherry-blossom', name: 'Cherry Blossom', tab: 'Flowers', category: 'Wildflowers',
    defaultColor: 'sakura', meaning: 'Treasure this moment',
    description: 'Delicate pink blooms reminding us time is sweet.', defaultScale: 1.08, pivotY: 0.94,
    render: (uid, col) => renderWatercolorSprigFlower(uid, resolveColor('sakura', col), 'cherry'),
  },
  'forget-me-not': {
    id: 'forget-me-not', name: 'Forget-Me-Not', tab: 'Flowers', category: 'Wildflowers',
    defaultColor: 'sky', meaning: 'Never forget me',
    description: 'Tiny blue stars for bonds that last.', defaultScale: 0.96, pivotY: 0.92,
    render: (uid, col) => renderWatercolorSprigFlower(uid, resolveColor('sky', col), 'cluster'),
  },
  'delphinium-sky': {
    id: 'delphinium-sky', name: 'Sky Delphinium', tab: 'Flowers', category: 'Wildflowers',
    defaultColor: 'sky', meaning: 'Open, kind heart',
    description: 'Tall airy blue stems full of honesty.', defaultScale: 1.06, pivotY: 0.94,
    render: (uid, col) => renderWatercolorSprigFlower(uid, resolveColor('sky', col), 'lavender'),
  },
  'jasmine-vine': {
    id: 'jasmine-vine', name: 'Jasmine Vine', tab: 'Flowers', category: 'Lilies',
    defaultColor: 'ivory', meaning: 'Sweet grace & peace',
    description: 'Delicate starry scent of calm evenings.', defaultScale: 1.04, pivotY: 0.94,
    render: (uid, col) => renderWatercolorSprigFlower(uid, resolveColor('ivory', col), 'cluster'),
  },
  'lily-of-valley': {
    id: 'lily-of-valley', name: 'Lily of the Valley', tab: 'Flowers', category: 'Lilies',
    defaultColor: 'white', meaning: 'Sweet happiness returns',
    description: 'Tiny hanging bells ringing in gentle luck.', defaultScale: 1.0, pivotY: 0.94,
    render: (uid, col) => renderWatercolorSprigFlower(uid, resolveColor('white', col), 'bell'),
  },
  'white-astilbe': {
    id: 'white-astilbe', name: 'White Astilbe', tab: 'Flowers', category: 'Wildflowers',
    defaultColor: 'white', meaning: 'Soft, patient wishes',
    description: 'Feathery plumes sent with gentle hope.', defaultScale: 1.06, pivotY: 0.94,
    render: (uid, col) => renderWatercolorSprigFlower(uid, resolveColor('white', col), 'lavender'),
  },
  'rose-anemone': {
    id: 'rose-anemone', name: 'Blush Anemone', tab: 'Flowers', category: 'Peonies',
    defaultColor: 'blush', meaning: 'Always waiting',
    description: 'Soft petals keeping watch over your heart.', defaultScale: 1.0, pivotY: 0.92,
    render: (uid, col) => renderWatercolorAnemone(uid, resolveColor('blush', col)),
  },

  // === 12 GREENERY & FILLERS ===
  'eucalyptus-parvifolia': {
    id: 'eucalyptus-parvifolia', name: 'Eucalyptus', tab: 'Greenery', category: 'Foliage',
    meaning: 'Calm & healing', description: 'Fresh silver-green leaves to soothe the mind.', defaultScale: 1.15, pivotY: 0.94,
    render: () => renderWatercolorGreenery('#7A9480', '#58715F', null, 'oval'),
  },
  'silver-dollar-euc': {
    id: 'silver-dollar-euc', name: 'Silver Dollar Leaf', tab: 'Greenery', category: 'Foliage',
    meaning: 'Safe and protected', description: 'Round sage coins framing the blooms.', defaultScale: 1.15, pivotY: 0.94,
    render: () => renderWatercolorGreenery('#8DA396', '#677C70', null, 'round'),
  },
  'babys-breath': {
    id: 'babys-breath', name: "Baby's Breath", tab: 'Greenery', category: 'Fillers',
    meaning: 'Love that stays', description: 'Tiny white stars that never fade.', defaultScale: 1.12, pivotY: 0.94,
    render: () => renderWatercolorGreenery('#9EB09A', '#738570', null, 'babys'),
  },
  'dusty-miller': {
    id: 'dusty-miller', name: 'Dusty Miller', tab: 'Greenery', category: 'Foliage',
    meaning: 'Quiet happiness', description: 'Velvet silver leaves soft as a whisper.', defaultScale: 1.08, pivotY: 0.94,
    render: () => renderWatercolorGreenery('#B8C3BC', '#8D9A92', null, 'dusty'),
  },
  'olive-branch': {
    id: 'olive-branch', name: 'Olive Branch', tab: 'Greenery', category: 'Foliage',
    meaning: 'Peace & friendship', description: 'Timeless green leaves for harmony.', defaultScale: 1.15, pivotY: 0.94,
    render: () => renderWatercolorGreenery('#7E8E69', '#5D6C4A', null, 'narrow'),
  },
  'italian-ruscus': {
    id: 'italian-ruscus', name: 'Italian Ruscus', tab: 'Greenery', category: 'Foliage',
    meaning: 'Always steady', description: 'Glossy pointed leaves that stay fresh.', defaultScale: 1.14, pivotY: 0.94,
    render: () => renderWatercolorGreenery('#5F7A57', '#445C3E', null, 'narrow'),
  },
  'waxflower-blush': {
    id: 'waxflower-blush', name: 'Blush Waxflower', tab: 'Greenery', category: 'Fillers',
    meaning: 'Lasting sweetness', description: 'Delicate pink buds tucked through the stems.', defaultScale: 1.1, pivotY: 0.94,
    render: () => renderWatercolorGreenery('#6C8265', '#4F634A', '#EBB8BE', 'narrow'),
  },
  'bunny-tails': {
    id: 'bunny-tails', name: 'Bunny Tails', tab: 'Greenery', category: 'Fillers',
    meaning: 'Soft cozy comfort', description: 'Fluffy cream plumes gentle to the touch.', defaultScale: 1.05, pivotY: 0.94,
    render: () => renderWatercolorGreenery('#E6D9C6', '#CBB9A0', null, 'bunny'),
  },
  'fern-frond': {
    id: 'fern-frond', name: 'Woodland Fern', tab: 'Greenery', category: 'Foliage',
    meaning: 'Secret warmth', description: 'Feathery forest frond adding airy grace.', defaultScale: 1.14, pivotY: 0.94,
    render: () => renderWatercolorGreenery('#6C8A61', '#4C6842', null, 'fern'),
  },
  'rosemary-sprig': {
    id: 'rosemary-sprig', name: 'Rosemary Sprig', tab: 'Greenery', category: 'Foliage',
    meaning: 'Always remembered', description: 'Fragrant stems honoring fond memories.', defaultScale: 1.08, pivotY: 0.94,
    render: () => renderWatercolorGreenery('#687E69', '#4A5E4B', null, 'narrow'),
  },
  'hypericum-berry': {
    id: 'hypericum-berry', name: 'Rose Berries', tab: 'Greenery', category: 'Fillers',
    meaning: 'Warm little spark', description: 'Tiny rosy berries bringing cheerful color.', defaultScale: 1.04, pivotY: 0.94,
    render: () => renderWatercolorGreenery('#627B58', '#4A6141', '#D47F7D', 'oval'),
  },
  'myrtle-sprig': {
    id: 'myrtle-sprig', name: 'Myrtle Sprig', tab: 'Greenery', category: 'Fillers',
    meaning: 'Rooting for you', description: 'Green sprigs wishing you the best.', defaultScale: 1.08, pivotY: 0.94,
    render: () => renderWatercolorGreenery('#647D5B', '#4A6142', null, 'oval'),
  },
};

function getStemStyle(type) {
  switch (type) {
    case 'eucalyptus-parvifolia': return { color: '#58715F', width: 2.5 };
    case 'silver-dollar-euc': return { color: '#677C70', width: 2.5 };
    case 'babys-breath': return { color: '#738570', width: 2.1 };
    case 'dusty-miller': return { color: '#8D9A92', width: 2.5 };
    case 'olive-branch': return { color: '#5D6C4A', width: 2.5 };
    case 'italian-ruscus': return { color: '#445C3E', width: 2.5 };
    case 'waxflower-blush': return { color: '#4F634A', width: 2.4 };
    case 'bunny-tails': return { color: '#C7B69B', width: 2.2 };
    case 'fern-frond': return { color: '#4C6842', width: 2.5 };
    case 'rosemary-sprig': return { color: '#4A5E4B', width: 2.4 };
    case 'hypericum-berry': return { color: '#4A6141', width: 2.4 };
    case 'myrtle-sprig': return { color: '#4A6142', width: 2.4 };
    case 'tulip-blush':
    case 'french-white-tulip':
    case 'butter-daffodil': return { color: '#627C5D', width: 3.8 };
    case 'lavender-sprig':
    case 'cherry-blossom':
    case 'forget-me-not':
    case 'delphinium-sky':
    case 'jasmine-vine':
    case 'lily-of-valley':
    case 'white-astilbe': return { color: '#647B5E', width: 2.5 };
    case 'stargazer-lily':
    case 'white-orchid':
    case 'white-magnolia':
    case 'hydrangea-blush': return { color: '#536D4E', width: 3.2 };
    default: return { color: '#5A7355', width: 3.2 };
  }
}

// === 48 CRAFTED DECORATIONS & ACCESSORIES ===
function makeDec(id, name, category, meaning, description, renderBody, defaultScale = 0.85, pivotY = 0.5) {
  return {
    id, name, tab: 'Decor', category, meaning, description, defaultScale, pivotY,
    render: (uid) => (
      <svg key={uid} viewBox="0 0 90 130" className="w-full h-full overflow-visible">
        {renderBody(uid)}
      </svg>
    ),
  };
}
function makeBf(id, name, c1, c2, spot = '#FFFFFF') {
  return makeDec(id, name, 'Butterflies', 'Gentle joy arriving', 'Fluttering light resting on your blooms.', () => (
    <g transform="translate(45,62)">
      <path d="M-2 0 C-26 -28, -36 -4, -18 8 C-10 13, -3 8, -2 2 Z" fill={c1} opacity="0.92" />
      <path d="M2 0 C26 -28, 36 -4, 18 8 C10 13, 3 8, 2 2 Z" fill={c1} opacity="0.92" />
      <path d="M-2 4 C-20 8, -22 28, -8 24 C-3 22, -2 12, -2 4 Z" fill={c2} opacity="0.9" />
      <path d="M2 4 C20 8, 22 28, 8 24 C3 22, 2 12, 2 4 Z" fill={c2} opacity="0.9" />
      <circle cx="-16" cy="-6" r="2.6" fill={spot} opacity="0.8" />
      <circle cx="16" cy="-6" r="2.6" fill={spot} opacity="0.8" />
      <ellipse cx="0" cy="6" rx="2.2" ry="12" fill="#4B4039" />
      <path d="M-1 -6 Q-6 -16 -9 -18 M1 -6 Q6 -16 9 -18" stroke="#4B4039" strokeWidth="1" fill="none" strokeLinecap="round" />
    </g>
  ), 0.78);
}

const DECOR_ENTRIES = [
  makeBf('blush-butterfly', 'Blush Butterfly', '#F0BFC0', '#D99499'),
  makeBf('gold-butterfly', 'Gold Butterfly', '#E5C77B', '#C49D4A', '#FFF9E8'),
  makeBf('pearl-butterfly', 'Pearl Butterfly', '#FAF6EE', '#DDD2BE', '#C4A265'),
  makeBf('sage-butterfly', 'Sage Butterfly', '#A9BEA4', '#7B9476'),
  makeBf('sky-butterfly', 'Sky Butterfly', '#BBD7EE', '#7BA5C9'),
  makeBf('lavender-butterfly', 'Lilac Butterfly', '#D7C4EC', '#A385C6'),
  makeBf('peach-butterfly', 'Peach Butterfly', '#F6C8AD', '#DC9474'),
  makeBf('monarch-soft', 'Amber Butterfly', '#EBA464', '#BA6F3B', '#2E2A26'),
  makeDec('pearl-drape', 'Pearl Drape', 'Pearls', 'Timeless grace', 'Soft ivory pearls draped across the bouquet.', () => (
    <g>{[[16, 46], [26, 56], [38, 63], [52, 63], [64, 56], [74, 46]].map(([x, y], i) => (
      <g key={i}><circle cx={x} cy={y} r="4.8" fill="#F8F3E8" stroke="#D5C7AF" strokeWidth="0.6" /><circle cx={x - 1.5} cy={y - 1.5} r="1.4" fill="#FFFFFF" /></g>
    ))}</g>
  ), 0.96),
  makeDec('pearl-drop', 'Dewdrop Pearl', 'Pearls', 'Quiet sparkle', 'A single luminous pearl catch of light.', () => (
    <g><circle cx="45" cy="60" r="9" fill="#FAF5EA" stroke="#D5C7AF" strokeWidth="0.8" /><circle cx="42" cy="56" r="2.6" fill="#FFFFFF" /></g>
  ), 0.72),
  makeDec('pearl-cluster', 'Pearl Trio', 'Pearls', 'Three sweet wishes', 'Cluster of delicate heirloom pearls.', () => (
    <g>{[[36, 58, 7], [52, 54, 8], [46, 68, 6]].map(([x, y, r], i) => (
      <g key={i}><circle cx={x} cy={y} r={r} fill="#FAF5EA" stroke="#D5C7AF" strokeWidth="0.7" /><circle cx={x - 2} cy={y - 2} r="2" fill="#FFFFFF" /></g>
    ))}</g>
  ), 0.76),
  makeDec('gold-beads', 'Champagne Beads', 'Pearls', 'Golden sparkle', 'Tiny champagne beads catching warm light.', () => (
    <g>{[[20, 50], [32, 60], [45, 65], [58, 60], [70, 50]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="3.8" fill="#D4B370" stroke="#9C7C3B" strokeWidth="0.5" />
    ))}</g>
  ), 0.92),
  makeDec('crystal-pin', 'Crystal Pin', 'Pearls', 'Bright light', 'Clear faceted pin glowing inside the blooms.', () => (
    <g><path d="M45 62 L45 104" stroke="#B7C0C4" strokeWidth="1.2" /><polygon points="45,42 56,54 45,66 34,54" fill="#EEF6F8" stroke="#9EB5BC" strokeWidth="0.8" /><polygon points="45,45 52,54 45,56" fill="#FFFFFF" opacity="0.85" /></g>
  ), 0.78),
  makeDec('rose-quartz', 'Rose Quartz Bead', 'Pearls', 'Kindness to yourself', 'Soft pink stone symbolizing gentle love.', () => (
    <g><circle cx="45" cy="58" r="10" fill="#F2C8CE" stroke="#C8929B" strokeWidth="0.8" /><ellipse cx="42" cy="54" rx="3.5" ry="2" fill="#FFFFFF" opacity="0.65" /></g>
  ), 0.74),
  makeDec('amber-bead', 'Honey Amber Bead', 'Pearls', 'Warm comfort', 'Glowing honey drop like late afternoon sun.', () => (
    <g><circle cx="45" cy="58" r="9.5" fill="#E6B26A" stroke="#AD7832" strokeWidth="0.8" /><ellipse cx="42" cy="54" rx="3" ry="2" fill="#FFF3D4" opacity="0.7" /></g>
  ), 0.72),
  makeDec('pearl-ribbon-drop', 'Pearl Tassel', 'Pearls', 'Graceful finish', 'Hanging thread of delicate mini pearls.', () => (
    <g><path d="M45 32 L45 86" stroke="#C4A265" strokeWidth="0.9" />{[42, 54, 66, 78, 90].map((y, i) => <circle key={i} cx="45" cy={y} r={3.6 - i * 0.2} fill="#FAF5EA" stroke="#D5C7AF" strokeWidth="0.5" />)}</g>
  ), 0.85),
  makeDec('gift-tag-ivory', 'Ivory Name Tag', 'Tags', 'Chosen just for you', 'Add custom words in the Wrapping panel.', () => (
    <g><path d="M45 14 L45 44" stroke="#B5A082" strokeWidth="1.2" /><rect x="21" y="42" width="48" height="32" rx="3" fill="#FFFDF9" stroke="#C4A265" strokeWidth="1.1" /><circle cx="45" cy="48" r="2.2" fill="#E5DDD1" /></g>
  ), 1.0, 0.2),
  makeDec('gift-tag-kraft', 'Kraft Name Tag', 'Tags', 'Handmade warmth', 'Add custom words in the Wrapping panel.', () => (
    <g><path d="M45 14 L45 44" stroke="#8C6D4B" strokeWidth="1.2" /><rect x="21" y="42" width="48" height="32" rx="3" fill="#C9A882" stroke="#9B7953" strokeWidth="1.1" /><circle cx="45" cy="48" r="2.2" fill="#F2E7D8" /></g>
  ), 1.0, 0.2),
  makeDec('heart-charm-gold', 'Gold Heart Charm', 'Tags', 'Always close', 'Small hanging gold heart catching the light.', () => (
    <g><path d="M45 18 L45 50" stroke="#C4A265" strokeWidth="1.2" /><path d="M45 78 C24 62, 22 44, 34 40 C40 38, 45 46, 45 46 C45 46, 50 38, 56 40 C68 44, 66 62, 45 78 Z" fill="#D8BA7C" stroke="#A18040" strokeWidth="1" /></g>
  ), 0.78, 0.2),
  makeDec('heart-charm-blush', 'Rose Heart Charm', 'Tags', 'Sent with love', 'Hanging porcelain blush heart.', () => (
    <g><path d="M45 18 L45 50" stroke="#BA8883" strokeWidth="1.2" /><path d="M45 78 C24 62, 22 44, 34 40 C40 38, 45 46, 45 46 C45 46, 50 38, 56 40 C68 44, 66 62, 45 78 Z" fill="#E3B1AD" stroke="#B67B76" strokeWidth="1" /></g>
  ), 0.78, 0.2),
  makeDec('heart-charm-pearl', 'Pearl Heart Charm', 'Tags', 'Pure affection', 'Delicate cream heart locket.', () => (
    <g><path d="M45 18 L45 50" stroke="#C4A265" strokeWidth="1.1" /><path d="M45 78 C24 62, 22 44, 34 40 C40 38, 45 46, 45 46 C45 46, 50 38, 56 40 C68 44, 66 62, 45 78 Z" fill="#FAF5EA" stroke="#C9B99F" strokeWidth="1" /></g>
  ), 0.78, 0.2),
  makeDec('wax-seal-pin', 'Wax Seal Tag', 'Tags', 'Sealed promise', 'Miniature stamped wax seal charm.', () => (
    <g><circle cx="45" cy="58" r="14" fill="#B86B62" stroke="#85443C" strokeWidth="1" /><circle cx="45" cy="58" r="9.5" fill="none" stroke="#F0D0CA" strokeWidth="0.8" /><path d="M45 63 C39 58, 39 53, 42 52 C44 51, 45 54, 45 54 C45 54, 46 51, 48 52 C51 53, 51 58, 45 63 Z" fill="#FCECE9" /></g>
  ), 0.78),
  makeDec('brass-key', 'Tiny Gold Key', 'Tags', 'You hold my heart', 'Vintage brass charm key.', () => (
    <g fill="none" stroke="#B6924E" strokeWidth="2.4" strokeLinecap="round"><circle cx="45" cy="40" r="8" /><line x1="45" y1="48" x2="45" y2="82" /><line x1="45" y1="72" x2="54" y2="72" /><line x1="45" y1="79" x2="52" y2="79" /></g>
  ), 0.76),
  makeDec('mini-envelope', 'Mini Love Note', 'Tags', 'Secret wish inside', 'Tucked cream envelope among the stems.', () => (
    <g><rect x="24" y="46" width="42" height="28" rx="2" fill="#FAF5EA" stroke="#CBBCA4" strokeWidth="1" /><path d="M24 46 L45 62 L66 46" fill="none" stroke="#CBBCA4" strokeWidth="1" /><circle cx="45" cy="60" r="3.8" fill="#C4776B" /></g>
  ), 0.85),
  makeDec('dried-orange', 'Dried Orange Slice', 'Dried', 'Cozy winter sun', 'Warm translucent citrus accent.', () => (
    <g><circle cx="45" cy="60" r="18" fill="#D98B3E" stroke="#9C5720" strokeWidth="1.8" /><circle cx="45" cy="60" r="13.5" fill="#F2B86A" opacity="0.85" />{[0, 45, 90, 135].map((a) => <line key={a} x1="45" y1="46" x2="45" y2="74" stroke="#9C5720" strokeWidth="0.9" transform={`rotate(${a} 45 60)`} />)}</g>
  ), 0.76),
  makeDec('cinnamon-bundle', 'Cinnamon Sticks', 'Dried', 'Warm home smell', 'Twine-tied fragrant cinnamon bundle.', () => (
    <g><rect x="36" y="34" width="7" height="52" rx="3" fill="#8C5939" transform="rotate(-10 40 60)" /><rect x="46" y="34" width="7" height="52" rx="3" fill="#A36B46" transform="rotate(8 50 60)" /><path d="M32 60 L58 60" stroke="#D5C2A3" strokeWidth="2.4" /></g>
  ), 0.8),
  makeDec('wheat-stem', 'Golden Wheat', 'Dried', 'Abundant joy', 'Warm harvested grain sprig.', () => (
    <g><path d="M45 104 L45 28" stroke="#C49F5D" strokeWidth="1.4" />{[36, 44, 52, 60, 68].map((y, i) => <g key={i}><ellipse cx="39" cy={y} rx="3.4" ry="5.6" fill="#E3C481" transform={`rotate(-25 39 ${y})`} /><ellipse cx="51" cy={y} rx="3.4" ry="5.6" fill="#D4B26C" transform={`rotate(25 51 ${y})`} /></g>)}</g>
  ), 0.9),
  makeDec('cotton-boll', 'Cotton Boll', 'Dried', 'Cloud-soft care', 'Fluffy white cotton puff on rustic stem.', () => (
    <g><path d="M45 66 L45 110" stroke="#6B5443" strokeWidth="2" /><circle cx="38" cy="54" r="9" fill="#FFFDF8" stroke="#E2DACB" strokeWidth="0.6" /><circle cx="52" cy="54" r="9" fill="#FFFDF8" stroke="#E2DACB" strokeWidth="0.6" /><circle cx="45" cy="46" r="10" fill="#FFFFFF" stroke="#E2DACB" strokeWidth="0.6" /></g>
  ), 0.82),
  makeDec('gold-leaf-sprig', 'Gilded Leaf', 'Dried', 'Luminous pride', 'Hand-painted champagne gold foliage.', () => (
    <g><path d="M45 104 Q45 68 45 28" stroke="#B6934A" strokeWidth="1.5" fill="none" />{[[35, 50, -35], [55, 44, 35], [34, 72, -38], [56, 66, 38]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx="6" ry="12" fill="#DCBF7B" opacity="0.92" transform={`rotate(${r} ${x} ${y})`} />)}</g>
  ), 0.92),
  makeDec('pinecone-mini', 'Tiny Pinecone', 'Dried', 'Steady roots', 'Cozy woodland accent.', () => (
    <g><ellipse cx="45" cy="60" rx="11" ry="15" fill="#7D583E" />{[48, 55, 62, 69].map((y, i) => <path key={i} d={`M${36 + (i % 2)} ${y} Q45 ${y + 6} ${54 - (i % 2)} ${y}`} stroke="#4E3524" strokeWidth="1.2" fill="none" />)}</g>
  ), 0.72),
  makeDec('feather-ivory', 'Ivory Feather', 'Dried', 'Light as air', 'Soft cream plume for gentle dreams.', () => (
    <g><path d="M45 102 Q43 60 46 22" stroke="#C7BBA7" strokeWidth="1.2" fill="none" /><path d="M46 24 C60 38, 62 72, 45 86 C30 70, 32 40, 46 24 Z" fill="#FBF7EE" stroke="#DDD2BE" strokeWidth="0.6" /></g>
  ), 0.9),
  makeDec('star-anise', 'Star Anise', 'Dried', 'Sweet spice', 'Warm brown star-shaped botanical.', () => (
    <g transform="translate(45,60)">{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <ellipse key={a} cx="0" cy="-9" rx="3" ry="7" fill="#7B4C32" transform={`rotate(${a})`} />)}<circle cx="0" cy="0" r="3" fill="#4E2F1E" /></g>
  ), 0.68),
  makeDec('gold-star-pin', 'Star Pin', 'Whimsical', 'You are magic', 'Twinkling brushed gold star.', () => (
    <g><path d="M45 64 L45 104" stroke="#B6934A" strokeWidth="1.1" /><path d="M45 36 L49 48 L62 48 L51 56 L55 68 L45 60 L35 68 L39 56 L28 48 L41 48 Z" fill="#E3C376" stroke="#AA8639" strokeWidth="0.7" /></g>
  ), 0.78),
  makeDec('crescent-moon', 'Crescent Moon', 'Whimsical', 'Sweet dreams', 'Delicate gold crescent charm.', () => (
    <g><path d="M51 40 A18 18 0 1 0 51 76 A14 14 0 1 1 51 40 Z" fill="#DFC078" stroke="#A8853A" strokeWidth="0.8" /></g>
  ), 0.76),
  makeDec('fairy-light', 'Warm Fairy Spark', 'Whimsical', 'Cozy glow', 'Tiny twinkling light nestled in the leaves.', () => (
    <g><circle cx="45" cy="58" r="14" fill="#FBE8A6" opacity="0.32" /><circle cx="45" cy="58" r="7" fill="#FFE8A3" opacity="0.72" /><circle cx="45" cy="58" r="3.2" fill="#FFFFFF" /></g>
  ), 0.76),
  makeDec('music-note', 'Gold Music Note', 'Whimsical', 'Heart’s melody', 'Whimsical golden eighth note.', () => (
    <g fill="#C8A25A"><ellipse cx="38" cy="70" rx="7" ry="5" transform="rotate(-18 38 70)" /><rect x="43" y="34" width="2.6" height="36" /><path d="M45 34 Q58 38 56 50" stroke="#C8A25A" strokeWidth="3" fill="none" /></g>
  ), 0.7),
  makeDec('tiny-ladybug', 'Tiny Ladybug', 'Whimsical', 'Good luck', 'Sweet red ladybug for happy days.', () => (
    <g transform="translate(45,60)"><circle cx="0" cy="-7" r="4" fill="#2E2A26" /><ellipse cx="0" cy="2" rx="8" ry="10" fill="#CE4B47" /><line x1="0" y1="-7" x2="0" y2="12" stroke="#2E2A26" strokeWidth="1" /><circle cx="-3.5" cy="0" r="1.4" fill="#2E2A26" /><circle cx="3.5" cy="3" r="1.4" fill="#2E2A26" /></g>
  ), 0.62),
  makeDec('gold-sparkle-duo', 'Gold Sparkles', 'Whimsical', 'Little shimmer', 'Soft floating 4-point star sparkles.', () => (
    <g fill="#DFC078">{[[36, 48, 9], [56, 62, 6]].map(([x, y, s], i) => <path key={i} d={`M${x} ${y - s} Q${x + 1} ${y - 1} ${x + s} ${y} Q${x + 1} ${y + 1} ${x} ${y + s} Q${x - 1} ${y + 1} ${x - s} ${y} Q${x - 1} ${y - 1} ${x} ${y - s} Z`} />)}</g>
  ), 0.78),
  makeDec('tiny-bee', 'Honey Bee', 'Whimsical', 'Sweet devotion', 'Gentle little bee bringing sunshine.', () => (
    <g transform="translate(45,60)"><ellipse cx="-7" cy="-6" rx="8" ry="4.5" fill="rgba(255,255,255,0.85)" stroke="#D5CBB8" strokeWidth="0.6" transform="rotate(-24 -7 -6)" /><ellipse cx="7" cy="-6" rx="8" ry="4.5" fill="rgba(255,255,255,0.85)" stroke="#D5CBB8" strokeWidth="0.6" transform="rotate(24 7 -6)" /><ellipse cx="0" cy="2" rx="8.5" ry="6" fill="#E8BE52" /><rect x="-4" y="-3.5" width="2.4" height="11" fill="#3B3026" /><rect x="2" y="-3.5" width="2.4" height="11" fill="#3B3026" /></g>
  ), 0.68),
  makeDec('crown-mini', 'Tiny Gold Crown', 'Whimsical', 'You are treasured', 'Sweet miniature gilded crown.', () => (
    <g><path d="M26 68 L29 44 L40 54 L45 38 L50 54 L61 44 L64 68 Z" fill="#DFBE74" stroke="#A68236" strokeWidth="1" /></g>
  ), 0.7),
  makeDec('bow-mini-blush', 'Mini Blush Bow', 'Ribbons', 'Sweet knot', 'Delicate tiny satin bow.', () => (
    <g fill="#E2AEB0" stroke="#B67E82" strokeWidth="0.7"><path d="M45 58 C28 44, 22 58, 30 64 C38 68, 43 62, 45 58 Z" /><path d="M45 58 C62 44, 68 58, 60 64 C52 68, 47 62, 45 58 Z" /><path d="M44 60 L38 80 M46 60 L52 80" stroke="#C98F92" strokeWidth="3.2" strokeLinecap="round" /><circle cx="45" cy="58" r="4" fill="#D59A9E" /></g>
  ), 0.78),
  makeDec('bow-mini-cream', 'Mini Satin Bow', 'Ribbons', 'Graceful touch', 'Soft ivory mini ribbon bow.', () => (
    <g fill="#F4ECDD" stroke="#CABBA3" strokeWidth="0.7"><path d="M45 58 C28 44, 22 58, 30 64 C38 68, 43 62, 45 58 Z" /><path d="M45 58 C62 44, 68 58, 60 64 C52 68, 47 62, 45 58 Z" /><path d="M44 60 L38 80 M46 60 L52 80" stroke="#E5D9C4" strokeWidth="3.2" strokeLinecap="round" /><circle cx="45" cy="58" r="4" fill="#E3D4BC" /></g>
  ), 0.78),
  makeDec('bow-mini-sage', 'Mini Sage Bow', 'Ribbons', 'Gentle calm', 'Soft botanical sage bow.', () => (
    <g fill="#9BB097" stroke="#687D64" strokeWidth="0.7"><path d="M45 58 C28 44, 22 58, 30 64 C38 68, 43 62, 45 58 Z" /><path d="M45 58 C62 44, 68 58, 60 64 C52 68, 47 62, 45 58 Z" /><path d="M44 60 L38 80 M46 60 L52 80" stroke="#859B81" strokeWidth="3.2" strokeLinecap="round" /><circle cx="45" cy="58" r="4" fill="#7D9379" /></g>
  ), 0.78),
  makeDec('lace-doily', 'Lace Collar Peek', 'Ribbons', 'Heirloom charm', 'Delicate scalloped lace peeking behind petals.', () => (
    <g><circle cx="45" cy="60" r="22" fill="#FFFDF9" stroke="#DDD2C1" strokeWidth="1" opacity="0.88" strokeDasharray="3 3" /><circle cx="45" cy="60" r="15" fill="none" stroke="#E5DBD0" strokeWidth="0.8" /></g>
  ), 0.94),
  makeDec('gold-halo-ring', 'Gold Wire Halo', 'Ribbons', 'Warm circle', 'Minimalist brushed brass botanical hoop.', () => (
    <circle cx="45" cy="60" r="24" fill="none" stroke="#C9A864" strokeWidth="1.6" />
  ), 1.0),
  makeDec('confetti-hearts', 'Tiny Hearts', 'Ribbons', 'So much love', 'Scattered blush paper hearts.', () => (
    <g fill="#DF9FA3" opacity="0.9">{[[32, 48, 0.55], [56, 44, 0.48], [46, 66, 0.6]].map(([x, y, s], i) => (
      <path key={i} transform={`translate(${x},${y}) scale(${s})`} d="M0 10 C-14 0, -14 -12, -6 -12 C-2 -12, 0 -8, 0 -8 C0 -8, 2 -12, 6 -12 C14 -12, 14 0, 0 10 Z" />
    ))}</g>
  ), 0.85),
  makeDec('ribbon-streamer', 'Silk Streamer', 'Ribbons', 'Flowing grace', 'Soft fluttering ivory silk tail.', () => (
    <path d="M44 26 Q32 52 52 72 Q62 84 48 106" stroke="#E9DEC8" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.9" />
  ), 0.95),
  makeDec('tassel-gold', 'Champagne Tassel', 'Ribbons', 'Luxury finish', 'Braided silk & gold hanging tassel.', () => (
    <g><path d="M45 20 L45 46" stroke="#C4A265" strokeWidth="1.4" /><circle cx="45" cy="48" r="4" fill="#D4B370" /><path d="M41 50 L36 82 M45 50 L45 84 M49 50 L54 82" stroke="#D9BA79" strokeWidth="2.4" strokeLinecap="round" /></g>
  ), 0.85),
];

DECOR_ENTRIES.forEach((d) => { BOTANICAL_REGISTRY[d.id] = d; });

const ALL_BOTANICALS = Object.values(BOTANICAL_REGISTRY);
const FLOWER_LIST = ALL_BOTANICALS.filter((b) => b.tab === 'Flowers');
const GREENERY_LIST = ALL_BOTANICALS.filter((b) => b.tab === 'Greenery');
const DECOR_LIST = ALL_BOTANICALS.filter((b) => b.tab === 'Decor');

// ============================================================================
// 8. 11 OCCASION TEMPLATES & SMART BOUQUET GENERATOR
// ============================================================================
function mkStem(prefix, i, type, x, y, s = 1, r = 0, c = undefined, len = 1, f = false) {
  return { id: `${prefix}_${i}`, type, x, y, s, r, f, z: i + 1, len, ...(c ? { c } : {}) };
}

const BOUQUET_TEMPLATES = [
  {
    id: 'birthday', name: 'Birthday', emoji: '🎂', theme: 'romantic-watercolor', wrap: 'korean-layered', ribbon: 'satin-cream', arrangeStyle: 'round', audio: 'piano',
    note: "Happy Birthday! Wishing you soft mornings, warm laughter, and dreams blooming effortlessly all year long.",
    items: [
      mkStem('bd', 0, 'eucalyptus-parvifolia', -68, -44, 1.18, -28),
      mkStem('bd', 1, 'eucalyptus-parvifolia', 68, -42, 1.16, 26, undefined, 1, true),
      mkStem('bd', 2, 'babys-breath', 0, -64, 1.12, 0),
      mkStem('bd', 3, 'coral-charm-peony', -30, -24, 1.12, -10, 'coral'),
      mkStem('bd', 4, 'blush-garden-rose', 30, -22, 1.08, 12, 'blush'),
      mkStem('bd', 5, 'cream-ranunculus', 0, -4, 1.05, -2, 'ivory'),
      mkStem('bd', 6, 'tulip-blush', -46, 6, 1.02, -20, 'sakura'),
      mkStem('bd', 7, 'peach-juliet-rose', 44, 8, 1.0, 18, 'peach'),
      mkStem('bd', 8, 'white-astilbe', -18, -50, 0.96, -8),
      mkStem('bd', 9, 'blush-butterfly', 34, -46, 0.78, 12),
    ],
  },
  {
    id: 'anniversary', name: 'Anniversary', emoji: '💍', theme: 'dark-romance', wrap: 'luxury-linen', ribbon: 'champagne-silk', arrangeStyle: 'round', audio: 'harp',
    note: "Another year of quiet magic, shared coffee, and choosing you every single day. Forever grateful for us.",
    items: [
      mkStem('an', 0, 'italian-ruscus', -68, -46, 1.15, -28),
      mkStem('an', 1, 'italian-ruscus', 68, -46, 1.15, 28, undefined, 1, true),
      mkStem('an', 2, 'velvet-crimson-rose', -26, -24, 1.14, -8, 'crimson'),
      mkStem('an', 3, 'burgundy-rose', 28, -22, 1.1, 10, 'burgundy'),
      mkStem('an', 4, 'ivory-david-rose', 0, -4, 1.12, 0, 'ivory'),
      mkStem('an', 5, 'white-orchid', -44, -8, 1.02, -20, 'ivory'),
      mkStem('an', 6, 'blush-silk-peony', 42, 6, 1.06, 16, 'blush'),
      mkStem('an', 7, 'pearl-drape', 0, 26, 0.95, 0),
    ],
  },
  {
    id: 'valentines', name: "Valentine's Day", emoji: '🌹', theme: 'romantic-watercolor', wrap: 'dusky-rose-silk', ribbon: 'velvet-blush', arrangeStyle: 'round', audio: 'piano',
    note: "You make ordinary days glow. Sending you velvet roses, soft music, and all of my heart.",
    items: [
      mkStem('vl', 0, 'eucalyptus-parvifolia', -64, -40, 1.12, -26),
      mkStem('vl', 1, 'eucalyptus-parvifolia', 64, -40, 1.12, 26, undefined, 1, true),
      mkStem('vl', 2, 'velvet-crimson-rose', 0, -34, 1.16, 0, 'crimson'),
      mkStem('vl', 3, 'velvet-crimson-rose', -34, -10, 1.08, -14, 'crimson'),
      mkStem('vl', 4, 'velvet-crimson-rose', 34, -10, 1.08, 14, 'crimson'),
      mkStem('vl', 5, 'blush-silk-peony', 0, 8, 1.1, 0, 'blush'),
      mkStem('vl', 6, 'heart-charm-gold', 0, 38, 0.78, 0),
    ],
  },
  {
    id: 'eid', name: 'Eid Mubarak', emoji: '🌙', theme: 'minimalist-botanical', wrap: 'ivory-satin', ribbon: 'champagne-silk', arrangeStyle: 'round', audio: 'harp',
    note: "Eid Mubarak! Wishing you and your loved ones abundant peace, joyful gatherings, and endless blessings.",
    items: [
      mkStem('ei', 0, 'olive-branch', -66, -46, 1.16, -26),
      mkStem('ei', 1, 'olive-branch', 66, -46, 1.16, 26, undefined, 1, true),
      mkStem('ei', 2, 'jasmine-vine', 0, -56, 1.08, 0, 'ivory'),
      mkStem('ei', 3, 'white-orchid', -28, -18, 1.06, -12, 'ivory'),
      mkStem('ei', 4, 'ivory-david-rose', 28, -18, 1.08, 10, 'ivory'),
      mkStem('ei', 5, 'hydrangea-blush', 0, 2, 1.1, 0, 'ivory'),
      mkStem('ei', 6, 'crescent-moon', 32, -46, 0.76, 10),
      mkStem('ei', 7, 'gold-star-pin', -32, -44, 0.72, -10),
    ],
  },
  {
    id: 'mothers', name: "Mother's Day", emoji: '🌷', theme: 'dreamy-pastel', wrap: 'sage-linen', ribbon: 'lace-ivory', arrangeStyle: 'wildflower', audio: 'musicbox',
    note: "For your gentle strength, endless patience, and warm heart — thank you for being home.",
    items: [
      mkStem('md', 0, 'silver-dollar-euc', -68, -44, 1.14, -26),
      mkStem('md', 1, 'babys-breath', 62, -46, 1.1, 24),
      mkStem('md', 2, 'hydrangea-blush', -24, -26, 1.12, -10, 'blush'),
      mkStem('md', 3, 'blush-silk-peony', 28, -22, 1.1, 10, 'sakura'),
      mkStem('md', 4, 'pink-carnation', -40, 8, 1.0, -18, 'sakura'),
      mkStem('md', 5, 'peach-juliet-rose', 0, 0, 1.06, 0, 'peach'),
      mkStem('md', 6, 'dusty-carnation', 38, 10, 1.0, 16, 'dusty'),
      mkStem('md', 7, 'lavender-sprig', 0, -58, 1.05, 4, 'lavender'),
    ],
  },
  {
    id: 'congrats', name: 'Congratulations', emoji: '✨', theme: 'korean-floral', wrap: 'clear-vellum', ribbon: 'champagne-silk', arrangeStyle: 'round', audio: 'harp',
    note: "So endlessly proud of you! You worked so hard for this moment — celebrate every bit of it.",
    items: [
      mkStem('cg', 0, 'eucalyptus-parvifolia', -64, -44, 1.14, -26),
      mkStem('cg', 1, 'fern-frond', 64, -46, 1.12, 26, undefined, 1, true),
      mkStem('cg', 2, 'golden-sunflower', 0, -34, 1.14, 0, 'butter'),
      mkStem('cg', 3, 'peach-juliet-rose', -32, -10, 1.06, -12, 'peach'),
      mkStem('cg', 4, 'white-magnolia', 32, -10, 1.06, 12, 'ivory'),
      mkStem('cg', 5, 'cream-ranunculus', 0, 8, 1.02, 0, 'ivory'),
      mkStem('cg', 6, 'gold-butterfly', 36, -42, 0.78, 12),
    ],
  },
  {
    id: 'sorry', name: "I'm Sorry", emoji: '🤍', theme: 'minimalist-botanical', wrap: 'kraft-paper', ribbon: 'twine', arrangeStyle: 'minimalist', audio: 'piano',
    note: "I am truly sorry. Your feelings matter deeply to me, and I hope these soft blooms bring a little peace.",
    items: [
      mkStem('sr', 0, 'olive-branch', -58, -42, 1.12, -24),
      mkStem('sr', 1, 'french-white-tulip', -16, -24, 1.06, -8, 'white'),
      mkStem('sr', 2, 'white-orchid', 22, -12, 1.04, 10, 'ivory'),
      mkStem('sr', 3, 'forget-me-not', -36, 4, 0.96, -16, 'sky'),
      mkStem('sr', 4, 'ivory-david-rose', 6, 10, 1.04, 0, 'ivory'),
    ],
  },
  {
    id: 'thankyou', name: 'Thank You', emoji: '💌', theme: 'vintage-letter', wrap: 'vintage-news', ribbon: 'satin-cream', arrangeStyle: 'round', audio: 'piano',
    note: "Thank you for your kindness, your time, and always knowing just how to brighten my day.",
    items: [
      mkStem('ty', 0, 'dusty-miller', -64, -40, 1.1, -24),
      mkStem('ty', 1, 'waxflower-blush', 64, -42, 1.1, 24),
      mkStem('ty', 2, 'peach-juliet-rose', -26, -22, 1.08, -10, 'peach'),
      mkStem('ty', 3, 'hydrangea-blush', 28, -22, 1.12, 10, 'blush'),
      mkStem('ty', 4, 'cream-ranunculus', 0, 2, 1.02, 0, 'ivory'),
      mkStem('ty', 5, 'chamomile-daisy', -38, 10, 0.96, -18, 'white'),
    ],
  },
  {
    id: 'getwell', name: 'Get Well Soon', emoji: '🍵', theme: 'minimalist-botanical', wrap: 'sage-linen', ribbon: 'satin-cream', arrangeStyle: 'wildflower', audio: 'musicbox',
    note: "Wishing you soft blankets, slow healing days, and gentle sunshine resting by your window.",
    items: [
      mkStem('gw', 0, 'rosemary-sprig', -60, -46, 1.1, -24),
      mkStem('gw', 1, 'lavender-sprig', -28, -46, 1.06, -12, 'lavender'),
      mkStem('gw', 2, 'chamomile-daisy', 0, -24, 1.02, 0, 'white'),
      mkStem('gw', 3, 'lavender-sprig', 28, -44, 1.06, 12, 'lavender'),
      mkStem('gw', 4, 'lily-of-valley', 40, -6, 0.98, 16, 'white'),
      mkStem('gw', 5, 'hydrangea-blush', -14, 4, 1.08, -6, 'ivory'),
    ],
  },
  {
    id: 'missyou', name: 'I Miss You', emoji: '🦋', theme: 'dreamy-pastel', wrap: 'korean-layered', ribbon: 'dusky-silk', arrangeStyle: 'cascading', audio: 'piano',
    note: "Counting down the days until we sit side by side again. Until then, keeping you close in every bloom.",
    items: [
      mkStem('my', 0, 'babys-breath', -54, -46, 1.1, -20),
      mkStem('my', 1, 'cherry-blossom', 18, -56, 1.12, 10, 'sakura'),
      mkStem('my', 2, 'lavender-rose', -22, -20, 1.04, -12, 'lavender'),
      mkStem('my', 3, 'pink-camellia', 16, -6, 1.02, 8, 'sakura'),
      mkStem('my', 4, 'forget-me-not', -18, 18, 0.96, -10, 'sky'),
      mkStem('my', 5, 'lavender-butterfly', 34, -28, 0.78, 12),
    ],
  },
  {
    id: 'justbecause', name: 'Just Because', emoji: '🌸', theme: 'korean-floral', wrap: 'kraft-paper', ribbon: 'lace-ivory', arrangeStyle: 'wildflower', audio: 'musicbox',
    note: "No special occasion — I just thought of you and wanted to leave something soft and happy in your day.",
    items: [
      mkStem('jb', 0, 'eucalyptus-parvifolia', -64, -44, 1.12, -26),
      mkStem('jb', 1, 'cherry-blossom', 24, -56, 1.08, 14, 'sakura'),
      mkStem('jb', 2, 'tulip-blush', -28, -22, 1.04, -12, 'sakura'),
      mkStem('jb', 3, 'chamomile-daisy', 4, -14, 0.98, 0, 'white'),
      mkStem('jb', 4, 'rose-anemone', 32, 0, 1.02, 14, 'blush'),
      mkStem('jb', 5, 'bunny-tails', -44, 4, 0.95, -20),
      mkStem('jb', 6, 'bunny-tails', 46, -24, 0.9, 20),
    ],
  },
];

const COLOR_HARMONIES = [
  ['blush', 'ivory', 'dusty'],
  ['ivory', 'peach', 'coral'],
  ['crimson', 'burgundy', 'ivory'],
  ['lavender', 'ivory', 'blush'],
  ['sky', 'white', 'butter'],
  ['apricot', 'peach', 'ivory'],
  ['sakura', 'white', 'blush'],
  ['sage', 'ivory', 'peach'],
];

function generateSmartBouquet({ occasionId, colors, recipient, mood, favFlowers, arrangeStyle }) {
  const baseTpl = BOUQUET_TEMPLATES.find((t) => t.id === occasionId) || BOUQUET_TEMPLATES[0];
  const harmony = COLOR_HARMONIES[Math.floor(Math.random() * COLOR_HARMONIES.length)];
  const colorPool = colors.length > 0 ? colors : harmony;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const now = Date.now().toString(36);
  const seed = Math.random() * Math.PI * 2;

  const occasionMap = {
    birthday: ['coral-charm-peony', 'blush-garden-rose', 'cream-ranunculus', 'tulip-blush'],
    anniversary: ['velvet-crimson-rose', 'ivory-david-rose', 'white-orchid', 'blush-silk-peony'],
    valentines: ['velvet-crimson-rose', 'blush-silk-peony', 'pink-camellia'],
    eid: ['jasmine-vine', 'white-orchid', 'ivory-david-rose', 'hydrangea-blush'],
    mothers: ['hydrangea-blush', 'blush-silk-peony', 'dusty-carnation', 'peach-juliet-rose'],
    congrats: ['golden-sunflower', 'white-magnolia', 'peach-juliet-rose', 'stargazer-lily'],
    sorry: ['french-white-tulip', 'forget-me-not', 'white-orchid', 'ivory-david-rose'],
    thankyou: ['peach-juliet-rose', 'cream-ranunculus', 'hydrangea-blush', 'chamomile-daisy'],
    getwell: ['lavender-sprig', 'chamomile-daisy', 'lily-of-valley', 'hydrangea-blush'],
    missyou: ['pink-camellia', 'lavender-rose', 'forget-me-not', 'cherry-blossom'],
    justbecause: ['tulip-blush', 'chamomile-daisy', 'cherry-blossom', 'rose-anemone'],
  };
  const moodMap = {
    romantic: ['velvet-crimson-rose', 'blush-garden-rose', 'blush-silk-peony', 'white-orchid'],
    joyful: ['coral-charm-peony', 'golden-sunflower', 'peach-juliet-rose', 'cherry-blossom'],
    peaceful: ['lavender-sprig', 'chamomile-daisy', 'french-white-tulip', 'jasmine-vine'],
    grateful: ['hydrangea-blush', 'peach-juliet-rose', 'ivory-david-rose', 'dusty-carnation'],
    apologetic: ['french-white-tulip', 'forget-me-not', 'ivory-david-rose', 'white-orchid'],
    warm: ['cafe-au-lait-dahlia', 'peach-juliet-rose', 'cream-ranunculus', 'golden-sunflower'],
  };

  const pool = [...new Set([...(occasionMap[occasionId] || []), ...(moodMap[mood] || [])])];
  const chosenBlooms = favFlowers.filter((f) => BOTANICAL_REGISTRY[f]).slice(0, 4);
  while (chosenBlooms.length < 7) chosenBlooms.push(pick(pool));

  const placed = [];
  const resolveSpot = (targetX, targetY, minDist = 34) => {
    let x = targetX, y = targetY;
    for (let attempt = 0; attempt < 28; attempt++) {
      const collides = placed.some((p) => Math.hypot(p.x - x, p.y - y) < minDist);
      if (!collides) break;
      const a = seed + attempt * 2.39996;
      const r = 10 + attempt * 2.2;
      x = Math.max(-76, Math.min(76, targetX + Math.cos(a) * r));
      y = Math.max(-72, Math.min(34, targetY + Math.sin(a) * (r * 0.72)));
    }
    const pt = { x: Math.round(x), y: Math.round(y) };
    placed.push(pt);
    return pt;
  };

  const style = arrangeStyle || baseTpl.arrangeStyle || 'round';
  const g1 = pick(['eucalyptus-parvifolia', 'olive-branch', 'silver-dollar-euc']);
  const g2 = pick(['babys-breath', 'waxflower-blush', 'italian-ruscus', 'dusty-miller']);
  const items = [
    { id: `sm_${now}_g0`, type: g1, x: -72, y: -46, s: 1.15, r: -28, f: false, z: 1, len: 1.08 },
    { id: `sm_${now}_g1`, type: g1, x: 72, y: -44, s: 1.14, r: 28, f: true, z: 2, len: 1.08 },
    { id: `sm_${now}_g2`, type: g2, x: Math.round(Math.sin(seed) * 32), y: -62, s: 1.06, r: Math.round(Math.sin(seed) * 14), f: false, z: 3, len: 1.12 },
  ];

  chosenBlooms.forEach((fid, i) => {
    const t = i / Math.max(1, chosenBlooms.length - 1);
    let tx = 0, ty = -18, sc = 1.04, len = 1;
    if (style === 'round') {
      const ang = seed + i * 2.39996;
      const rad = i === 0 ? 6 : 24 + Math.sqrt(i) * 19;
      tx = Math.cos(ang) * rad;
      ty = -14 + Math.sin(ang) * (rad * 0.65);
      sc = i === 0 ? 1.16 : 0.96 + (i % 2) * 0.08;
    } else if (style === 'cascading') {
      tx = Math.sin(seed + t * 2.6) * 52;
      ty = -52 + t * 88;
      sc = 1.14 - t * 0.22;
      len = 1.08;
    } else if (style === 'wildflower') {
      tx = Math.sin(seed + i * 2.1) * 66;
      ty = -64 + ((i * 27) % 80);
      sc = 0.94 + (i % 3) * 0.09;
      len = 1.04 + (i % 3) * 0.08;
    } else {
      const pts = [[-8, -28], [26, -6], [-28, 10], [8, 22], [-18, -50], [34, -36], [2, -62]];
      [tx, ty] = pts[i % pts.length];
      sc = i === 0 ? 1.14 : 0.94;
      len = 1.16;
    }
    const { x, y } = resolveSpot(tx, ty, style === 'minimalist' ? 30 : 32);
    items.push({
      id: `sm_${now}_f${i}`, type: fid, x, y, s: Number(sc.toFixed(2)),
      r: Math.round((x / 68) * 18 + wcJitter(i, seed, 5)),
      f: i % 3 === 1, z: 4 + i, len: Number(len.toFixed(2)),
      c: colorPool[i % colorPool.length],
    });
  });

  items.push({
    id: `sm_${now}_d0`,
    type: pick(['blush-butterfly', 'gold-butterfly', 'pearl-drape', 'heart-charm-gold']),
    x: Math.round(Math.sin(seed + 1) * 38), y: 28, s: 0.82, r: 0, f: false, z: 24,
  });

  const rec = (recipient || 'You').trim();
  const moodLines = {
    romantic: `Every petal here holds how deeply you are cherished, ${rec}.`,
    joyful: `Sending bright joy, big smiles, and a little extra sunshine your way, ${rec}!`,
    peaceful: `Wishing you calm breaths, soft light, and restful days ahead, ${rec}.`,
    grateful: `Thank you from the bottom of my heart for being who you are, ${rec}.`,
    apologetic: `I am truly sorry, ${rec}. Hoping these soft blooms bring a little peace between us.`,
    warm: `Thinking warmly of you today and sending a gentle hug across the miles, ${rec}.`,
  };
  return {
    title: `${rec}'s ${baseTpl.name} Bouquet`,
    recipient: rec,
    theme: baseTpl.theme,
    containerMode: 'wrap',
    wrap: baseTpl.wrap,
    ribbon: baseTpl.ribbon,
    arrangeStyle: style,
    audio: baseTpl.audio,
    suggestedNote: `${baseTpl.note}\n\n${moodLines[mood] || ''}`.trim(),
    items,
  };
}

function autoArrangeItems(items, style = 'round') {
  const foliage = items.filter((it) => BOTANICAL_REGISTRY[it.type]?.tab === 'Greenery');
  const decor = items.filter((it) => BOTANICAL_REGISTRY[it.type]?.tab === 'Decor');
  const blooms = items.filter((it) => BOTANICAL_REGISTRY[it.type]?.tab === 'Flowers');
  const updated = [];
  foliage.forEach((it, i) => {
    const spread = (i % 2 === 0 ? -1 : 1) * (48 + Math.floor(i / 2) * 18);
    updated.push({ ...it, x: Math.max(-84, Math.min(84, spread)), y: -44 - (i % 3) * 10, r: Math.round(spread * 0.42), z: 1 + i });
  });
  blooms.forEach((it, i) => {
    const t = i / Math.max(1, blooms.length - 1);
    let x = 0, y = -16, r = 0, s = it.s || 1.04;
    if (style === 'round') {
      const ang = i * 2.39996;
      const rad = i === 0 ? 0 : 24 + Math.sqrt(i) * 18;
      x = Math.cos(ang) * rad;
      y = -14 + Math.sin(ang) * (rad * 0.65);
      r = Math.round((x / 60) * 18);
    } else if (style === 'cascading') {
      x = Math.sin(t * 3.1) * 48;
      y = -56 + t * 92;
      r = Math.round(x * 0.35);
      s = Math.max(0.84, 1.12 - t * 0.22);
    } else if (style === 'wildflower') {
      x = Math.sin(i * 2.2) * 66;
      y = -62 + ((i * 29) % 82);
      r = Math.round(x * 0.28);
    } else {
      const pts = [[-10, -28], [26, -8], [-28, 12], [10, 22], [-18, -50], [34, -36], [0, -64]];
      [x, y] = pts[i % pts.length];
      r = Math.round(x * 0.25);
    }
    updated.push({ ...it, x: Math.round(x), y: Math.round(y), r, s: Number(s.toFixed(2)), z: 10 + i });
  });
  decor.forEach((it, i) => {
    updated.push({ ...it, z: 30 + i });
  });
  return updated;
}

// ============================================================================
// 9. SCHEMA, STORAGE, SETTINGS, BACKEND ADAPTER, .ICS & PERMANENT URL CHECKS
// ============================================================================
const STORAGE_KEY = 'bloomcraft_draft_v3';
const COLLECTION_KEY = 'bloomcraft_collection_v2';
const SETTINGS_KEY = 'bloomcraft_settings_v1';

function loadSettings() {
  try {
    const raw = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}');
    return {
      publicBaseUrl: typeof raw.publicBaseUrl === 'string' ? raw.publicBaseUrl.trim() : '',
      backendUrl: typeof raw.backendUrl === 'string' ? raw.backendUrl.trim().replace(/\/+$/, '') : '',
      backendAnonKey: typeof raw.backendAnonKey === 'string' ? raw.backendAnonKey.trim() : '',
    };
  } catch {
    return { publicBaseUrl: '', backendUrl: '', backendAnonKey: '' };
  }
}
function saveSettings(s) {
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)); } catch { /* ignore */ }
}
function isTemporaryOrigin() {
  try {
    const href = window.location.href || '';
    if (!/^https?:\/\//i.test(href)) return true;
    const h = window.location.hostname || '';
    return /^(localhost|127\.0\.0\.1|0\.0\.0\.0)$/i.test(h) || /scf\.usercontent|gemini\.google|sandbox|blob:|srcdoc/i.test(href);
  } catch { return true; }
}
function resolveShareBase(settings) {
  if (settings?.publicBaseUrl && /^https?:\/\//i.test(settings.publicBaseUrl.trim())) {
    const u = settings.publicBaseUrl.trim().split('#')[0];
    return { base: u, isTemporary: false, custom: true };
  }
  const href = (window.location.href || '').split('#')[0];
  return { base: href, isTemporary: isTemporaryOrigin(), custom: false };
}

function downloadCalendarReminderICS(bouquet, shareUrl) {
  if (!bouquet.openOnDate) return false;
  const [yy, mm, dd] = bouquet.openOnDate.split('-');
  const [hh, min] = (bouquet.openOnTime || '09:00').split(':');
  const dt = `${yy}${mm}${dd}T${hh.padStart(2, '0')}${min.padStart(2, '0')}00`;
  const uid = `bloomcraft-${Date.now()}@bloomcraft.local`;
  const desc = `Send "${bouquet.title}" to ${bouquet.recipient}.\\nGift link: ${shareUrl || '(Open BloomCraft to copy)'}`;
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//BloomCraft//Digital Boutique//EN',
    'BEGIN:VEVENT', `UID:${uid}`, `DTSTAMP:${dt}`, `DTSTART:${dt}`,
    `SUMMARY:Send BloomCraft Bouquet to ${bouquet.recipient}`,
    `DESCRIPTION:${desc}`, 'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n');
  const a = document.createElement('a');
  a.download = `Send-Bouquet-${bouquet.recipient.replace(/[^a-z0-9]/gi, '_')}.ics`;
  a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  return true;
}

const STARTER_BOUQUET = {
  v: 1,
  title: "Elena's Birthday Bouquet",
  sender: 'Clara',
  recipient: 'Elena',
  signature: 'Always, Clara',
  note: "Happy Birthday, dearest Elena! Wishing you soft mornings, laughter over warm tea, and dreams blooming effortlessly around you.",
  font: 'dancing',
  paperTexture: 'cotton',
  cardBorder: 'botanical',
  inkColor: '#2E2A26',
  align: 'center',
  theme: 'romantic-watercolor',
  backdrop: 'linen',
  arrangeStyle: 'round',
  containerMode: 'wrap',
  wrap: 'korean-layered',
  vase: 'clear-cylinder',
  ribbon: 'satin-cream',
  showRibbon: true,
  ribbonText: '',
  tagText: '',
  companion: 'none',
  breeze: 'soft',
  atmosphere: 'petals',
  audio: 'piano',
  natureSounds: [],
  customMelody: '0245420-',
  animateOnUnwrap: true,
  confetti: true,
  envelopeColor: 'parchment',
  sealColor: 'terracotta',
  sealEmblem: 'heart',
  sealMonogram: '',
  postmarkCity: '',
  openOnDate: '',
  openOnTime: '09:00',
  openOnTz: typeof Intl !== 'undefined' ? Intl.DateTimeFormat().resolvedOptions().timeZone : 'UTC',
  allowPeekEarly: true,
  requirePasscode: false,
  photoCaption: 'Sweet memories',
  hasPhoto: false,
  hasVoice: false,
  photoRef: '',
  voiceRef: '',
  items: BOUQUET_TEMPLATES[0].items,
};

function validatePayload(raw) {
  if (!raw || typeof raw !== 'object' || raw.v !== 1) return null;
  if (!Array.isArray(raw.items) || raw.items.length > 44) return null;
  const cleanStr = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
  const cleanItems = [];
  for (const it of raw.items) {
    if (!it || typeof it !== 'object' || !BOTANICAL_REGISTRY[it.type]) continue;
    cleanItems.push({
      id: typeof it.id === 'string' ? it.id.slice(0, 24) : `it_${Math.random().toString(36).slice(2, 8)}`,
      type: it.type,
      x: Math.max(-220, Math.min(220, Number(it.x) || 0)),
      y: Math.max(-220, Math.min(180, Number(it.y) || 0)),
      s: Math.max(0.4, Math.min(2.2, Number(it.s) || 1)),
      r: Math.max(-180, Math.min(180, Number(it.r) || 0)),
      len: Math.max(0.65, Math.min(1.45, Number(it.len) || 1)),
      c: typeof it.c === 'string' && COLOR_PRESETS[it.c] ? it.c : undefined,
      f: Boolean(it.f),
      z: Number(it.z) || 0,
      locked: Boolean(it.locked),
      hidden: Boolean(it.hidden),
    });
  }
  return {
    v: 1,
    title: cleanStr(raw.title, 80) || 'Custom Bouquet',
    sender: cleanStr(raw.sender, 50) || 'A Friend',
    recipient: cleanStr(raw.recipient, 50) || 'You',
    signature: cleanStr(raw.signature, 48),
    note: cleanStr(raw.note, 500),
    font: FONTS[raw.font] ? raw.font : 'dancing',
    paperTexture: PAPER_TEXTURES[raw.paperTexture] ? raw.paperTexture : 'cotton',
    cardBorder: CARD_BORDERS[raw.cardBorder] ? raw.cardBorder : 'botanical',
    inkColor: INK_COLORS.some((k) => k.id === raw.inkColor) ? raw.inkColor : '#2E2A26',
    align: ['left', 'center', 'right'].includes(raw.align) ? raw.align : 'center',
    theme: VISUAL_THEMES[raw.theme] ? raw.theme : 'romantic-watercolor',
    backdrop: BACKDROPS[raw.backdrop] ? raw.backdrop : 'linen',
    arrangeStyle: ['round', 'cascading', 'wildflower', 'minimalist'].includes(raw.arrangeStyle) ? raw.arrangeStyle : 'round',
    containerMode: raw.containerMode === 'vase' ? 'vase' : 'wrap',
    wrap: WRAPS[raw.wrap] ? raw.wrap : 'korean-layered',
    vase: VASES[raw.vase] ? raw.vase : 'clear-cylinder',
    ribbon: RIBBONS[raw.ribbon] ? raw.ribbon : 'satin-cream',
    showRibbon: raw.showRibbon !== false,
    ribbonText: cleanStr(raw.ribbonText, 18),
    tagText: cleanStr(raw.tagText, 18),
    companion: raw.companion && COMPANION_GIFTS.some((g) => g.id === raw.companion) ? raw.companion : 'none',
    breeze: ['off', 'soft', 'dreamy'].includes(raw.breeze) ? raw.breeze : 'soft',
    atmosphere: ['none', 'petals', 'gold-dust', 'sparkles', 'butterflies'].includes(raw.atmosphere) ? raw.atmosphere : 'petals',
    audio: AUDIO_TRACKS[raw.audio] ? raw.audio : 'piano',
    natureSounds: Array.isArray(raw.natureSounds) ? raw.natureSounds.filter((n) => NATURE_SOUNDS.some((ns) => ns.id === n)).slice(0, 4) : [],
    customMelody: typeof raw.customMelody === 'string' && /^[0-5-]{8}$/.test(raw.customMelody) ? raw.customMelody : '0245420-',
    animateOnUnwrap: raw.animateOnUnwrap !== false,
    confetti: raw.confetti !== false,
    envelopeColor: ENVELOPE_COLORS[raw.envelopeColor] ? raw.envelopeColor : 'parchment',
    sealColor: SEAL_COLORS[raw.sealColor] ? raw.sealColor : 'terracotta',
    sealEmblem: SEAL_EMBLEMS.some((e) => e.id === raw.sealEmblem) ? raw.sealEmblem : 'heart',
    sealMonogram: cleanStr(raw.sealMonogram, 4),
    postmarkCity: cleanStr(raw.postmarkCity, 24),
    openOnDate: typeof raw.openOnDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.openOnDate) ? raw.openOnDate : '',
    openOnTime: typeof raw.openOnTime === 'string' && /^\d{2}:\d{2}$/.test(raw.openOnTime) ? raw.openOnTime : '09:00',
    openOnTz: cleanStr(raw.openOnTz, 48) || 'UTC',
    allowPeekEarly: raw.allowPeekEarly !== false,
    requirePasscode: Boolean(raw.requirePasscode),
    photoCaption: cleanStr(raw.photoCaption, 28) || 'Sweet memories',
    hasPhoto: Boolean(raw.hasPhoto),
    hasVoice: Boolean(raw.hasVoice),
    photoRef: cleanStr(raw.photoRef, 120),
    voiceRef: cleanStr(raw.voiceRef, 120),
    items: cleanItems,
  };
}

function stripDefaultsForShare(b) {
  const out = {
    v: 1, title: b.title, sender: b.sender, recipient: b.recipient, note: b.note,
    font: b.font, align: b.align, containerMode: b.containerMode, wrap: b.wrap,
    vase: b.vase, ribbon: b.ribbon, showRibbon: b.showRibbon, breeze: b.breeze,
    atmosphere: b.atmosphere, audio: b.audio, animateOnUnwrap: b.animateOnUnwrap, confetti: b.confetti,
    items: b.items.map(({ locked, hidden, len, c, f, ...rest }) => ({
      ...rest,
      ...(f ? { f: true } : {}),
      ...(c ? { c } : {}),
      ...(len && len !== 1 ? { len } : {}),
      ...(locked ? { locked: true } : {}),
      ...(hidden ? { hidden: true } : {}),
    })),
  };
  if (b.signature) out.signature = b.signature;
  if (b.theme && b.theme !== 'romantic-watercolor') out.theme = b.theme;
  if (b.backdrop && b.backdrop !== 'linen') out.backdrop = b.backdrop;
  if (b.paperTexture && b.paperTexture !== 'cotton') out.paperTexture = b.paperTexture;
  if (b.cardBorder && b.cardBorder !== 'botanical') out.cardBorder = b.cardBorder;
  if (b.inkColor && b.inkColor !== '#2E2A26') out.inkColor = b.inkColor;
  if (b.ribbonText) out.ribbonText = b.ribbonText;
  if (b.tagText) out.tagText = b.tagText;
  if (b.companion && b.companion !== 'none') out.companion = b.companion;
  if (b.envelopeColor && b.envelopeColor !== 'parchment') out.envelopeColor = b.envelopeColor;
  if (b.sealColor && b.sealColor !== 'terracotta') out.sealColor = b.sealColor;
  if (b.sealEmblem && b.sealEmblem !== 'heart') out.sealEmblem = b.sealEmblem;
  if (b.sealMonogram) out.sealMonogram = b.sealMonogram;
  if (b.postmarkCity) out.postmarkCity = b.postmarkCity;
  if (b.openOnDate) { out.openOnDate = b.openOnDate; out.openOnTime = b.openOnTime || '09:00'; out.openOnTz = b.openOnTz || 'UTC'; out.allowPeekEarly = b.allowPeekEarly !== false; }
  if (b.natureSounds?.length) out.natureSounds = b.natureSounds;
  if (b.audio === 'custom') out.customMelody = b.customMelody;
  if (b.photoRef) { out.photoRef = b.photoRef; out.photoCaption = b.photoCaption; out.hasPhoto = true; }
  if (b.voiceRef) { out.voiceRef = b.voiceRef; out.hasVoice = true; }
  return out;
}

function encodeBouquetToUrl(bouquet, encryptedBundle = null, settings = null) {
  const { base, isTemporary, custom } = resolveShareBase(settings);
  if (encryptedBundle) {
    return {
      url: `${base}#/gift?e=${encodeURIComponent(encryptedBundle)}`,
      compressed: encryptedBundle,
      bytes: encryptedBundle.length,
      encrypted: true,
      isTemporary,
      customBase: custom,
    };
  }
  const json = JSON.stringify(stripDefaultsForShare(bouquet));
  const compressed = LZString.compressToEncodedURIComponent(json);
  return {
    url: `${base}#/gift?d=${compressed}`,
    compressed,
    bytes: compressed.length,
    encrypted: false,
    isTemporary,
    customBase: custom,
  };
}

function decodeBouquetFromHash() {
  const hash = window.location.hash || '';
  if (!hash.startsWith('#/gift')) return { mode: 'studio' };
  const qIdx = hash.indexOf('?');
  if (qIdx === -1) return { mode: 'invalid' };
  const params = new URLSearchParams(hash.slice(qIdx + 1));
  const enc = params.get('e');
  if (enc) return { mode: 'locked', bundle: decodeURIComponent(enc) };
  const d = params.get('d');
  if (!d) return { mode: 'invalid' };
  try {
    const json = LZString.decompressFromEncodedURIComponent(d);
    if (!json) return { mode: 'invalid' };
    const validated = validatePayload(JSON.parse(json));
    return validated ? { mode: 'gift', bouquet: validated } : { mode: 'invalid' };
  } catch {
    return { mode: 'invalid' };
  }
}

function loadCollection() {
  try {
    const arr = JSON.parse(localStorage.getItem(COLLECTION_KEY) || '[]');
    return Array.isArray(arr) ? arr : [];
  } catch { return []; }
}
function saveCollection(list) {
  try { localStorage.setItem(COLLECTION_KEY, JSON.stringify(list.slice(0, 40))); } catch { /* ignore */ }
}

// ============================================================================
// 10. LAYERED WRAP, VASE, CONVERGING STEMS, RIBBON, SEAL & STEM HELPERS
// ============================================================================
function getVasePath(shape) {
  if (shape === 'urn') return 'M140 202 Q150 226 116 270 Q106 322 142 372 L218 372 Q254 322 244 270 Q210 226 220 202 Z';
  if (shape === 'bulb') return 'M148 202 L144 234 Q102 280 120 338 Q134 374 180 374 Q226 374 240 338 Q258 280 216 234 L212 202 Z';
  return 'M132 206 L142 372 L218 372 L228 206 Z';
}

// Continuously connects every flower/greenery stem down behind the wrap fold
// (gathered at the ribbon pinch) or submerged into the vase water.
const ConvergingStemsSVG = memo(({ items, containerMode, bloomActive = false, embed = false }) => {
  const isVase = containerMode === 'vase';
  const sorted = useMemo(
    () => [...items].filter((i) => !i.hidden && BOTANICAL_REGISTRY[i.type]?.tab !== 'Decor').sort((a, b) => (a.z || 0) - (b.z || 0)),
    [items]
  );

  const paths = sorted.map((it, idx) => {
    const meta = BOTANICAL_REGISTRY[it.type];
    if (!meta) return null;
    const xOffset = it.x || 0;
    // If dragged far off the bouquet/vase to sit loose on the table, do not tether it.
    if (Math.abs(xOffset) > 125) return null;

    const cx = 180 + xOffset;
    const cy = STEM_BASE_Y + (it.y || 0);
    const s = it.s || 1;
    const rad = ((it.r || 0) * Math.PI) / 180;
    const { color, width } = getStemStyle(it.type);
    const sw = width * Math.max(0.75, Math.min(1.22, s));

    // Overlap 9px upward into the upper stem along its exact rotation angle for a seamless join.
    const sx = cx + Math.sin(rad) * 9 * s;
    const sy = cy - Math.cos(rad) * 9 * s;

    let d;
    if (isVase) {
      const ty = 356;
      if (cy >= ty - 10) return null;
      // Fan gently across the bottom of the vase like real stems crossing in water.
      const spreadTarget = Math.max(-26, Math.min(26, -xOffset * 0.28));
      const tx = 180 + spreadTarget;
      if (cy < 208) {
        const rimX = 180 + Math.max(-28, Math.min(28, xOffset * 0.34));
        const rimY = 212;
        d = `M${sx.toFixed(1)} ${sy.toFixed(1)} Q${rimX.toFixed(1)} ${rimY.toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)}`;
      } else {
        const cp1x = cx - Math.sin(rad) * Math.min(28, (ty - cy) * 0.3);
        const cp1y = cy + Math.cos(rad) * Math.min(28, (ty - cy) * 0.3);
        d = `M${sx.toFixed(1)} ${sy.toFixed(1)} C${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${tx.toFixed(1)} ${(ty - 42).toFixed(1)}, ${tx.toFixed(1)} ${ty.toFixed(1)}`;
      }
    } else {
      // Tucked snugly behind FrontWrapSVG & pinched behind the ribbon bow at (180, 286).
      const ty = 312;
      if (cy >= ty - 8) return null;
      const tx = 180 + Math.max(-10, Math.min(10, xOffset * 0.08));
      const distY = Math.max(18, ty - cy);
      const cp1x = cx - Math.sin(rad) * Math.min(34, distY * 0.36);
      const cp1y = cy + Math.cos(rad) * Math.min(34, distY * 0.36);
      const cp2x = tx + (cx - tx) * 0.14;
      const cp2y = ty - distY * 0.34;
      d = `M${sx.toFixed(1)} ${sy.toFixed(1)} C${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${tx.toFixed(1)} ${ty.toFixed(1)}`;
    }

    const animStyle = bloomActive
      ? {
          animationName: 'bcStemFade',
          animationDuration: '0.8s',
          animationTimingFunction: 'ease-out',
          animationFillMode: 'both',
          animationDelay: `${Math.min(idx * 0.09, 1.4)}s`,
        }
      : undefined;

    return (
      <g key={it.id} style={animStyle}>
        <path d={d} fill="none" stroke={color} strokeWidth={sw.toFixed(2)} strokeLinecap="round" opacity={isVase ? '0.84' : '0.92'} />
        <path d={d} fill="none" stroke="#93AC8C" strokeWidth={Math.max(0.7, sw * 0.28).toFixed(2)} strokeLinecap="round" opacity="0.34" transform="translate(-0.7, 0)" />
      </g>
    );
  });

  if (embed) return <g>{paths}</g>;
  return (
    <svg viewBox="0 0 360 400" className="w-full h-full overflow-visible pointer-events-none">
      {paths}
    </svg>
  );
});

const BackWrapSVG = ({ wrapId }) => {
  const w = WRAPS[wrapId] || WRAPS['korean-layered'];
  return (
    <svg viewBox="0 0 360 400" className="w-full h-full overflow-visible pointer-events-none">
      <defs>
        <pattern id={`news-pat-${wrapId}`} width="28" height="22" patternUnits="userSpaceOnUse">
          <rect width="28" height="22" fill={w.back} />
          <line x1="3" y1="6" x2="24" y2="6" stroke="#9A8F7C" strokeWidth="1" opacity="0.45" />
          <line x1="3" y1="11" x2="20" y2="11" stroke="#9A8F7C" strokeWidth="0.9" opacity="0.35" />
          <line x1="3" y1="16" x2="23" y2="16" stroke="#9A8F7C" strokeWidth="0.9" opacity="0.35" />
        </pattern>
      </defs>
      {w.style === 'korean' && (
        <>
          <path d="M52 108 Q108 60 158 102 L180 286 Z" fill={w.fold} stroke={w.stroke} strokeWidth="0.9" />
          <path d="M308 108 Q252 60 202 102 L180 286 Z" fill={w.fold} stroke={w.stroke} strokeWidth="0.9" />
        </>
      )}
      <path d="M68 122 L126 98 L180 120 L234 98 L292 122 L222 308 L138 308 Z" fill={w.style === 'news' ? `url(#news-pat-${wrapId})` : w.back} stroke={w.stroke} strokeWidth="1.2" />
      <path d="M98 118 L180 144 L262 118 L216 292 L144 292 Z" fill={w.inner} opacity="0.82" />
      <path d="M138 306 L124 388 L180 374 L236 388 L222 306 Z" fill={w.fold} stroke={w.stroke} strokeWidth="1" />
    </svg>
  );
};

const FrontWrapSVG = ({ wrapId }) => {
  const w = WRAPS[wrapId] || WRAPS['korean-layered'];
  return (
    <svg viewBox="0 0 360 400" className="w-full h-full overflow-visible pointer-events-none">
      <defs>
        <pattern id={`news-f-${wrapId}`} width="28" height="22" patternUnits="userSpaceOnUse">
          <rect width="28" height="22" fill={w.front} />
          <line x1="3" y1="6" x2="24" y2="6" stroke="#9A8F7C" strokeWidth="1" opacity="0.45" />
          <line x1="3" y1="11" x2="20" y2="11" stroke="#9A8F7C" strokeWidth="0.9" opacity="0.35" />
          <line x1="3" y1="16" x2="23" y2="16" stroke="#9A8F7C" strokeWidth="0.9" opacity="0.35" />
        </pattern>
      </defs>
      <path d="M74 202 L180 258 L142 326 L124 316 Z" fill={w.style === 'news' ? `url(#news-f-${wrapId})` : w.front} stroke={w.stroke} strokeWidth="1.1" opacity={w.style === 'vellum' ? 0.72 : 0.96} />
      <path d="M286 202 L180 258 L218 326 L236 316 Z" fill={w.fold} stroke={w.stroke} strokeWidth="1.1" opacity={w.style === 'vellum' ? 0.72 : 0.96} />
      <path d="M126 242 Q180 278 234 242 L212 326 Q180 338 148 326 Z" fill={w.front} stroke={w.stroke} strokeWidth="1.1" opacity={w.style === 'vellum' ? 0.65 : 0.96} />
      {w.style === 'korean' && (
        <path d="M126 242 Q180 278 234 242" fill="none" stroke={w.inner} strokeWidth="2.4" strokeLinecap="round" opacity="0.72" />
      )}
      {w.style === 'luxury' && (
        <path d="M84 214 L180 268 L276 214" fill="none" stroke="#C4A265" strokeWidth="1.4" opacity="0.78" />
      )}
    </svg>
  );
};

const VaseBackSVG = ({ vaseId }) => {
  const v = VASES[vaseId] || VASES['clear-cylinder'];
  const pathD = getVasePath(v.shape);
  const clipId = `vase-back-clip-${vaseId}`;
  return (
    <svg viewBox="0 0 360 400" className="w-full h-full overflow-visible pointer-events-none">
      <defs>
        <clipPath id={clipId}>
          <path d={pathD} />
        </clipPath>
      </defs>
      <ellipse cx="180" cy="378" rx="68" ry="12" fill="rgba(46,42,38,0.16)" />
      {v.kind === 'glass' && (
        <>
          <path d={pathD} fill={v.body} stroke={v.rim} strokeWidth="1.2" opacity="0.52" />
          <g clipPath={`url(#${clipId})`}>
            <rect x="90" y="250" width="180" height="132" fill="rgba(180,214,222,0.22)" />
            <ellipse cx="180" cy="250" rx="64" ry="7" fill="rgba(225,244,248,0.42)" stroke="rgba(154,194,204,0.4)" strokeWidth="0.9" />
          </g>
        </>
      )}
    </svg>
  );
};

const VaseFrontSVG = ({ vaseId }) => {
  const v = VASES[vaseId] || VASES['clear-cylinder'];
  const pathD = getVasePath(v.shape);
  return (
    <svg viewBox="0 0 360 400" className="w-full h-full overflow-visible pointer-events-none">
      <defs>
        <linearGradient id={`vf-${vaseId}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={v.base} />
          <stop offset="28%" stopColor={v.body} />
          <stop offset="55%" stopColor={v.hi} stopOpacity={v.kind === 'glass' ? 0.4 : 0.7} />
          <stop offset="100%" stopColor={v.base} />
        </linearGradient>
      </defs>
      <path d={pathD} fill={`url(#vf-${vaseId})`} stroke={v.rim} strokeWidth="1.4" opacity={v.kind === 'glass' ? 0.38 : 1} />
      {v.shape === 'fluted' && [150, 165, 180, 195, 210].map((x) => (
        <line key={x} x1={x} y1="212" x2={x + (x - 180) * -0.14} y2="366" stroke={v.hi} strokeWidth="2" opacity="0.35" />
      ))}
      {v.pattern === 'blue' && (
        <path d="M138 286 Q160 272 180 288 Q200 272 222 286 M146 318 Q180 296 214 318" fill="none" stroke="#5A769B" strokeWidth="2.4" opacity="0.55" strokeLinecap="round" />
      )}
      {v.pattern === 'weave' && [235, 260, 285, 310, 335, 358].map((y) => (
        <line key={y} x1="138" y1={y} x2="222" y2={y} stroke="#82633E" strokeWidth="1.4" opacity="0.42" />
      ))}
      <ellipse cx="180" cy="205" rx={v.shape === 'bulb' ? 32 : v.shape === 'urn' ? 40 : 46} ry="8" fill={v.kind === 'glass' ? 'rgba(255,255,255,0.22)' : v.body} stroke={v.rim} strokeWidth="1.4" />
      <path d="M148 228 Q144 290 154 352" fill="none" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" opacity={v.kind === 'glass' ? 0.56 : 0.36} />
    </svg>
  );
};

const RibbonBowSVG = ({ ribbonId, ribbonText, untying = false }) => {
  const rb = RIBBONS[ribbonId] || RIBBONS['satin-cream'];
  return (
    <svg viewBox="0 0 360 400" className="w-full h-full overflow-visible pointer-events-none">
      <g
        transform="translate(180, 286)"
        style={{
          transition: 'transform 1.1s cubic-bezier(0.22, 1, 0.36, 1), opacity 1.1s ease',
          transformOrigin: '180px 286px',
          opacity: untying ? 0 : 1,
          transform: untying ? 'translate(180px, 294px) scale(1.18)' : 'translate(180px, 286px)',
        }}
      >
        <rect x="-46" y="-8" width="92" height="16" rx="4" fill={rb.main} stroke={rb.shade} strokeWidth="1" />
        <path d="M-8 6 Q-32 42 -42 96 L-26 88 L-16 98 Q-12 52 -2 8 Z" fill={rb.main} stroke={rb.shade} strokeWidth="0.9" />
        <path d="M8 6 Q32 42 42 96 L26 88 L16 98 Q12 52 2 8 Z" fill={rb.shade} stroke={rb.shade} strokeWidth="0.9" />
        <path d="M0 0 C-36 -30, -68 -12, -52 14 C-40 30, -14 14, 0 2 Z" fill={rb.main} stroke={rb.shade} strokeWidth="1" strokeDasharray={rb.lace ? '3 2' : undefined} />
        <path d="M0 0 C36 -30, 68 -12, 52 14 C40 30, 14 14, 0 2 Z" fill={rb.main} stroke={rb.shade} strokeWidth="1" strokeDasharray={rb.lace ? '3 2' : undefined} />
        <path d="M-10 -6 Q-34 -16 -44 0" fill="none" stroke={rb.hi} strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />
        <path d="M10 -6 Q34 -16 44 0" fill="none" stroke={rb.hi} strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />
        <ellipse cx="0" cy="0" rx="11" ry="9" fill={rb.shade} stroke={rb.main} strokeWidth="1" />
        {ribbonText && (
          <text
            x="0" y="34" textAnchor="middle" fontSize="11" fill="#2E2A26"
            fontFamily="'Cormorant Garamond', Georgia, serif" fontStyle="italic" fontWeight="600"
            stroke="#FFFDF9" strokeWidth="2.4" paintOrder="stroke"
          >
            {String(ribbonText).slice(0, 18)}
          </text>
        )}
      </g>
    </svg>
  );
};

const BotanicalCornerFrame = ({ className = '', style = 'botanical' }) => {
  if (style === 'none') return null;
  if (style === 'hairline') return (
    <svg viewBox="0 0 80 80" className={className} fill="none" stroke="#C4A265" strokeWidth="1">
      <path d="M6 74 L6 6 L74 6" /><circle cx="12" cy="12" r="2" fill="#C4A265" />
    </svg>
  );
  if (style === 'rose') return (
    <svg viewBox="0 0 80 80" className={className} fill="none">
      <path d="M4 76 L4 10 C4 6, 6 4, 10 4 L76 4" stroke="#CE938E" strokeWidth="1.2" />
      <circle cx="18" cy="18" r="8" fill="#EBB8B6" opacity="0.7" />
      <circle cx="18" cy="18" r="4" fill="#BA7278" opacity="0.65" />
      <path d="M26 16 Q38 10 48 14 M16 26 Q10 38 14 48" stroke="#7A9484" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
  return (
    <svg viewBox="0 0 80 80" className={className} fill="none">
      <path d="M4 76 L4 10 C4 6, 6 4, 10 4 L76 4" stroke="#C4A265" strokeWidth="1.2" />
      <path d="M12 52 Q12 18 52 12" stroke="#5E715C" strokeWidth="1.1" strokeLinecap="round" />
      <ellipse cx="26" cy="18" rx="6" ry="3" fill="#8A9B85" opacity="0.75" transform="rotate(-22 26 18)" />
      <ellipse cx="18" cy="28" rx="3" ry="6" fill="#7A9484" opacity="0.75" transform="rotate(-18 18 28)" />
      <circle cx="15" cy="15" r="3" fill="#CE938E" opacity="0.85" />
    </svg>
  );
};

const WaxSealSVG = ({ colorId = 'terracotta', emblem = 'heart', monogram = '', size = 78, cracked = false }) => {
  const sc = SEAL_COLORS[colorId] || SEAL_COLORS.terracotta;
  const label = (monogram || 'B').slice(0, 4).toUpperCase();
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className="overflow-visible select-none drop-shadow-md"
      style={{ transition: 'transform 0.5s ease, opacity 0.5s ease', transform: cracked ? 'scale(1.06)' : 'scale(1)' }}
    >
      <defs>
        <radialGradient id={`ws-${colorId}`} cx="36%" cy="30%" r="72%">
          <stop offset="0%" stopColor={sc.main} />
          <stop offset="72%" stopColor={sc.deep} />
          <stop offset="100%" stopColor="#2A1D1B" stopOpacity="0.9" />
        </radialGradient>
      </defs>
      <g style={{ transform: cracked ? 'translate(-4px, 3px) rotate(-6deg)' : 'none', transition: 'transform 0.55s ease' }}>
        <path
          d="M50 6 C64 4, 79 11, 88 24 C95 36, 97 52, 91 66 C85 81, 72 93, 56 94 C40 96, 23 91, 14 78 C6 65, 4 49, 10 34 C16 19, 32 8, 50 6 Z"
          fill={`url(#ws-${colorId})`}
        />
        <circle cx="50" cy="50" r="31" fill="none" stroke={sc.main} strokeWidth="1.8" opacity="0.68" />
        <circle cx="50" cy="50" r="27" fill={sc.deep} opacity="0.45" />
        {emblem === 'heart' && (
          <path d="M50 64 C37 54, 34 42, 42 38 C46 36, 50 42, 50 42 C50 42, 54 36, 58 38 C66 42, 63 54, 50 64 Z" fill={sc.ink} opacity="0.92" />
        )}
        {emblem === 'rose' && (
          <g fill="none" stroke={sc.ink} strokeWidth="2.1" strokeLinecap="round" opacity="0.92">
            <circle cx="50" cy="48" r="10" />
            <path d="M44 48 C44 41, 56 41, 56 49 C56 54, 48 55, 47 49" />
            <path d="M50 58 L50 69 M50 64 Q42 62 40 57 M50 65 Q58 63 60 58" />
          </g>
        )}
        {emblem === 'moon' && (
          <path d="M56 36 A15 15 0 1 0 56 64 A12 12 0 1 1 56 36 Z" fill={sc.ink} opacity="0.92" />
        )}
        {emblem === 'butterfly' && (
          <g fill={sc.ink} opacity="0.92">
            <path d="M49 50 C36 34, 29 44, 35 53 C38 58, 45 55, 49 52 Z" />
            <path d="M51 50 C64 34, 71 44, 65 53 C62 58, 55 55, 51 52 Z" />
            <path d="M49 53 C39 58, 38 67, 44 66 C48 65, 49 58, 49 53 Z" />
            <path d="M51 53 C61 58, 62 67, 56 66 C52 65, 51 58, 51 53 Z" />
          </g>
        )}
        {emblem === 'star' && (
          <path d="M50 32 L54.5 44 L67 45 L57.5 53 L60.5 66 L50 59 L39.5 66 L42.5 53 L33 45 L45.5 44 Z" fill={sc.ink} opacity="0.92" />
        )}
        {emblem === 'monogram' && (
          <text
            x="50" y="56" textAnchor="middle"
            fontSize={label.length > 2 ? '16' : '22'}
            fontFamily="'Cormorant Garamond', Georgia, serif"
            fontWeight="600" fill={sc.ink} letterSpacing="1"
          >
            {label}
          </text>
        )}
      </g>
      {cracked && (
        <path d="M36 14 L48 36 L44 50 L57 63 L52 88" stroke="#2A1D1B" strokeWidth="2.4" fill="none" strokeLinecap="round" opacity="0.88" />
      )}
    </svg>
  );
};

function renderStemContent(meta, uid, item, tagText, isExport = false) {
  const len = meta.tab !== 'Decor' && item.len ? item.len : 1;
  const customTag = Boolean(tagText && (meta.id === 'gift-tag-ivory' || meta.id === 'gift-tag-kraft'));
  const tagColor = meta.id === 'gift-tag-kraft' ? '#FFFDF9' : '#5E715C';
  const tagBg = meta.id === 'gift-tag-kraft' ? '#C9A882' : '#FFFDF9';
  const innerSvg = meta.render(uid, item.c);

  if (isExport) {
    const isDecor = meta.tab === 'Decor';
    const sizedSvg = React.isValidElement(innerSvg)
      ? React.cloneElement(innerSvg, { width: isDecor ? 90 : 110, height: isDecor ? 130 : 185, x: 0, y: 0 })
      : innerSvg;
    return (
      <g transform={len !== 1 ? `translate(55, 175) scale(1, ${len}) translate(-55, -175)` : undefined}>
        {sizedSvg}
        {customTag && (
          <g>
            <rect x="20" y="50" width="50" height="22" rx="2" fill={tagBg} />
            <text
              x="45" y="64" textAnchor="middle" fontSize="9.5" fill={tagColor}
              fontFamily="'Cormorant Garamond', Georgia, serif" fontStyle="italic"
            >
              {String(tagText).slice(0, 14)}
            </text>
          </g>
        )}
      </g>
    );
  }

  return (
    <div
      className="relative w-full h-full pointer-events-none"
      style={len !== 1 ? { transform: `scaleY(${len})`, transformOrigin: '50% 94%' } : undefined}
    >
      {innerSvg}
      {customTag && (
        <div
          className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center px-1 text-center leading-none overflow-hidden whitespace-nowrap"
          style={{
            top: '50%', width: '48%', height: '14%',
            backgroundColor: tagBg, color: tagColor,
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontStyle: 'italic', fontSize: '9px',
          }}
        >
          {String(tagText).slice(0, 14)}
        </div>
      )}
    </div>
  );
}

const CompanionGiftBadge = ({ id, caption }) => {
  if (!id || id === 'none') return null;
  const g = COMPANION_GIFTS.find((x) => x.id === id);
  if (!g) return null;
  return (
    <div className="flex flex-col items-center gap-1 px-3 py-2.5 rounded-2xl bg-[#FFFDF9]/92 border border-[#E5DDD1] shadow-md backdrop-blur-sm select-none">
      {id === 'candle' ? (
        <div className="relative flex flex-col items-center">
          <span
            className="text-lg leading-none"
            style={{
              animationName: 'bcFlameFlicker',
              animationDuration: '1.8s',
              animationTimingFunction: 'ease-in-out',
              animationIterationCount: 'infinite',
            }}
          >
            🔥
          </span>
          <span className="text-xl leading-none -mt-1">🕯️</span>
        </div>
      ) : (
        <span className="text-3xl leading-none">{g.emoji}</span>
      )}
      <span className="text-[10px] bc-serif italic text-[#5E564E] max-w-[92px] text-center leading-tight">
        {id === 'polaroid' && caption ? caption : g.name}
      </span>
    </div>
  );
};

// Pure SVG bouquet composition helper for PNG & WebM export (zero CORS tainting!)
const ExportBouquetSVG = memo(({ bouquet, width = 360, height = 400, id }) => {
  const sortedStems = useMemo(
    () => [...bouquet.items].filter((i) => !i.hidden && BOTANICAL_REGISTRY[i.type]?.tab !== 'Decor').sort((a, b) => (a.z || 0) - (b.z || 0)),
    [bouquet.items]
  );
  const sortedDecor = useMemo(
    () => [...bouquet.items].filter((i) => !i.hidden && BOTANICAL_REGISTRY[i.type]?.tab === 'Decor').sort((a, b) => (a.z || 0) - (b.z || 0)),
    [bouquet.items]
  );
  const w = WRAPS[bouquet.wrap] || WRAPS['korean-layered'];
  const v = VASES[bouquet.vase] || VASES['clear-cylinder'];
  const rb = RIBBONS[bouquet.ribbon] || RIBBONS['satin-cream'];
  const isVase = bouquet.containerMode === 'vase';
  const vasePath = getVasePath(v.shape);
  const clipId = `exp-vase-clip-${id || 'bq'}`;

  const renderExportItem = (it) => {
    const meta = BOTANICAL_REGISTRY[it.type];
    if (!meta) return null;
    const isDecor = meta.tab === 'Decor';
    const bw = isDecor ? 90 : 110;
    const bh = isDecor ? 130 : 185;
    const cx = 180 + (it.x || 0);
    const cy = STEM_BASE_Y + (it.y || 0);
    const s = it.s || 1;
    const pivY = isDecor ? (meta.pivotY || 0.5) * 130 : (meta.pivotY || 0.9) * 185;
    return (
      <g
        key={it.id}
        transform={`translate(${cx}, ${cy}) rotate(${it.r || 0}) scale(${it.f ? -s : s}, ${s}) translate(${-bw / 2}, ${-pivY})`}
      >
        {renderStemContent(meta, `exp_${it.id}`, it, bouquet.tagText, true)}
      </g>
    );
  };

  return (
    <svg id={id} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 400" width={width} height={height}>
      <defs>
        <clipPath id={clipId}>
          <path d={vasePath} />
        </clipPath>
      </defs>
      {isVase ? (
        <g>
          <ellipse cx="180" cy="378" rx="68" ry="12" fill="rgba(46,42,38,0.14)" />
          {v.kind === 'glass' && (
            <>
              <path d={vasePath} fill={v.body} stroke={v.rim} strokeWidth="1.2" opacity="0.52" />
              <g clipPath={`url(#${clipId})`}>
                <rect x="90" y="250" width="180" height="132" fill="rgba(180,214,222,0.22)" />
                <ellipse cx="180" cy="250" rx="64" ry="7" fill="rgba(225,244,248,0.42)" stroke="rgba(154,194,204,0.4)" strokeWidth="0.9" />
              </g>
            </>
          )}
        </g>
      ) : (
        <g>
          {w.style === 'korean' && (
            <>
              <path d="M52 108 Q108 60 158 102 L180 286 Z" fill={w.fold} stroke={w.stroke} strokeWidth="0.9" />
              <path d="M308 108 Q252 60 202 102 L180 286 Z" fill={w.fold} stroke={w.stroke} strokeWidth="0.9" />
            </>
          )}
          <path d="M68 122 L126 98 L180 120 L234 98 L292 122 L222 308 L138 308 Z" fill={w.back} stroke={w.stroke} strokeWidth="1.2" />
          <path d="M98 118 L180 144 L262 118 L216 292 L144 292 Z" fill={w.inner} opacity="0.82" />
          <path d="M138 306 L124 388 L180 374 L236 388 L222 306 Z" fill={w.fold} stroke={w.stroke} strokeWidth="1" />
        </g>
      )}
      {/* Continuous stems tucked behind front wrap / submerged in vase */}
      <ConvergingStemsSVG items={bouquet.items} containerMode={bouquet.containerMode} embed />
      {sortedStems.map(renderExportItem)}
      {isVase ? (
        <g>
          <path d={vasePath} fill={v.body} stroke={v.rim} strokeWidth="1.4" opacity={v.kind === 'glass' ? 0.38 : 1} />
          <ellipse cx="180" cy="205" rx={v.shape === 'bulb' ? 32 : v.shape === 'urn' ? 40 : 46} ry="8" fill={v.kind === 'glass' ? 'rgba(255,255,255,0.22)' : v.body} stroke={v.rim} strokeWidth="1.4" />
        </g>
      ) : (
        <g>
          <path d="M74 202 L180 258 L142 326 L124 316 Z" fill={w.front} stroke={w.stroke} strokeWidth="1.1" opacity={w.style === 'vellum' ? 0.72 : 0.96} />
          <path d="M286 202 L180 258 L218 326 L236 316 Z" fill={w.fold} stroke={w.stroke} strokeWidth="1.1" opacity={w.style === 'vellum' ? 0.72 : 0.96} />
          <path d="M126 242 Q180 278 234 242 L212 326 Q180 338 148 326 Z" fill={w.front} stroke={w.stroke} strokeWidth="1.1" opacity={w.style === 'vellum' ? 0.65 : 0.96} />
          {w.style === 'korean' && (
            <path d="M126 242 Q180 278 234 242" fill="none" stroke={w.inner} strokeWidth="2.4" strokeLinecap="round" opacity="0.72" />
          )}
        </g>
      )}
      {!isVase && bouquet.showRibbon !== false && (
        <g transform="translate(180, 286)">
          <rect x="-46" y="-8" width="92" height="16" rx="4" fill={rb.main} stroke={rb.shade} strokeWidth="1" />
          <path d="M-8 6 Q-32 42 -42 96 L-26 88 L-16 98 Q-12 52 -2 8 Z" fill={rb.main} stroke={rb.shade} strokeWidth="0.9" />
          <path d="M8 6 Q32 42 42 96 L26 88 L16 98 Q12 52 2 8 Z" fill={rb.shade} stroke={rb.shade} strokeWidth="0.9" />
          <path d="M0 0 C-36 -30, -68 -12, -52 14 C-40 30, -14 14, 0 2 Z" fill={rb.main} stroke={rb.shade} strokeWidth="1" />
          <path d="M0 0 C36 -30, 68 -12, 52 14 C40 30, 14 14, 0 2 Z" fill={rb.main} stroke={rb.shade} strokeWidth="1" />
          <ellipse cx="0" cy="0" rx="11" ry="9" fill={rb.shade} stroke={rb.main} strokeWidth="1" />
          {bouquet.ribbonText && (
            <text x="0" y="34" textAnchor="middle" fontSize="11" fill="#2E2A26" fontFamily="'Cormorant Garamond', Georgia, serif" fontStyle="italic">
              {String(bouquet.ribbonText).slice(0, 18)}
            </text>
          )}
        </g>
      )}
      {sortedDecor.map(renderExportItem)}
    </svg>
  );
});

const AtmosphereOverlay = memo(({ mode, dark, reducedMotion = false, compact = false, paused = false }) => {
  const particles = useMemo(() => {
    const count = mode === 'butterflies' ? (compact ? 3 : 5) : (compact ? 5 : 14);
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${(i * 7.3 + 4) % 94}%`,
      top: `${(i * 11.7 + 6) % 86}%`,
      delay: `${(i * 0.85) % 8}s`,
      dur: `${mode === 'petals' ? 11 + (i % 5) * 2.2 : mode === 'butterflies' ? 15 + (i % 3) * 4 : 5.5 + (i % 4) * 1.4}s`,
      drift: `${(i % 2 === 0 ? 1 : -1) * (24 + (i % 4) * 14)}px`,
      size: 10 + (i % 4) * 4,
      color: i % 3 === 0 ? '#F2C6C6' : i % 3 === 1 ? '#FBE6CE' : '#E8D5E8',
    }));
  }, [mode, compact]);

  if (!mode || mode === 'none' || reducedMotion || paused) return null;

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-10" aria-hidden="true">
      {particles.map((p) => {
        if (mode === 'petals') {
          return (
            <div
              key={p.id}
              className="absolute -top-8 rounded-full opacity-0"
              style={{
                left: p.left,
                width: p.size,
                height: p.size * 0.65,
                background: p.color,
                borderRadius: '60% 40% 60% 40%',
                '--drift': p.drift,
                animationName: 'bcPetalFall',
                animationDuration: p.dur,
                animationTimingFunction: 'linear',
                animationIterationCount: 'infinite',
                animationDelay: p.delay,
              }}
            />
          );
        }
        if (mode === 'gold-dust') {
          return (
            <div
              key={p.id}
              className="absolute rounded-full"
              style={{
                left: p.left,
                top: p.top,
                width: dark ? 5 : 4,
                height: dark ? 5 : 4,
                background: dark ? '#F5DE99' : '#D4B370',
                boxShadow: dark && !compact ? '0 0 10px 2px rgba(245,222,153,0.6)' : 'none',
                animationName: 'bcGoldDrift',
                animationDuration: p.dur,
                animationTimingFunction: 'ease-in-out',
                animationIterationCount: 'infinite',
                animationDelay: p.delay,
              }}
            />
          );
        }
        if (mode === 'sparkles') {
          return (
            <div
              key={p.id}
              className="absolute text-sm select-none"
              style={{
                left: p.left,
                top: p.top,
                color: dark ? '#F6DFA0' : '#C8A35A',
                animationName: 'bcSparkle',
                animationDuration: p.dur,
                animationTimingFunction: 'ease-in-out',
                animationIterationCount: 'infinite',
                animationDelay: p.delay,
              }}
            >
              ✦
            </div>
          );
        }
        return (
          <div
            key={p.id}
            className="absolute text-lg select-none opacity-0"
            style={{
              top: p.top,
              left: 0,
              animationName: 'bcButterflyFloat',
              animationDuration: p.dur,
              animationTimingFunction: 'ease-in-out',
              animationIterationCount: 'infinite',
              animationDelay: p.delay,
            }}
          >
            🦋
          </div>
        );
      })}
    </div>
  );
});

const BotanicalStemLayer = memo(({
  item, meta, isSelected, breeze, tagText, bloomDelay, onPointerDown, onClick, isInteractive = true,
}) => {
  if (item.hidden || !meta) return null;
  const cx = 180 + (item.x || 0);
  const cy = STEM_BASE_Y + (item.y || 0);
  const s = item.s || 1;
  const pivY = (meta.pivotY || 0.9) * 185;
  const isDecor = meta.tab === 'Decor';
  const w = isDecor ? 90 : 110;
  const h = isDecor ? 130 : 185;
  const actualPivY = isDecor ? (meta.pivotY || 0.5) * 130 : pivY;

  // Decor items (pearls, hanging charms, tags, butterflies) stay cleanly in front of the wrap/ribbon.
  const zIndex = isDecor
    ? (isSelected ? 128 : 112 + Math.min(14, (item.z || 10) * 0.1))
    : (isSelected ? 90 : (item.z || 10) + 10);

  return (
    <div
      data-stem-id={item.id}
      onPointerDown={onPointerDown}
      onClick={onClick}
      className={`bc-stem bc-no-tap absolute select-none ${isSelected ? 'bc-stem-selected' : ''} ${isInteractive ? (item.locked ? 'cursor-not-allowed' : 'cursor-grab active:cursor-grabbing') : 'cursor-pointer'}`}
      style={{
        left: `${cx - w / 2}px`,
        top: `${cy - actualPivY}px`,
        width: `${w}px`,
        height: `${h}px`,
        transformOrigin: `${w / 2}px ${actualPivY}px`,
        transform: `rotate(${item.r || 0}deg) scale(${item.f ? -s : s}, ${s})`,
        zIndex,
        animationName: bloomDelay !== null ? 'bcBloomIn' : undefined,
        animationDuration: bloomDelay !== null ? '0.95s' : undefined,
        animationTimingFunction: bloomDelay !== null ? 'cubic-bezier(0.22, 1, 0.36, 1)' : undefined,
        animationFillMode: bloomDelay !== null ? 'both' : undefined,
        animationDelay: bloomDelay !== null ? `${bloomDelay}s` : undefined,
      }}
    >
      <div
        className="w-full h-full bc-anim-safe"
        style={{
          transformOrigin: `${w / 2}px ${actualPivY}px`,
          animationName: breeze === 'dreamy' ? 'bcSwayDreamy' : breeze === 'soft' ? 'bcSwaySoft' : undefined,
          animationDuration: breeze === 'dreamy' ? `${5 + ((item.z || 1) % 3) * 0.9}s` : breeze === 'soft' ? `${7 + ((item.z || 1) % 3)}s` : undefined,
          animationTimingFunction: 'ease-in-out',
          animationIterationCount: 'infinite',
          animationDelay: `${-((item.z || 1) * 0.7)}s`,
        }}
      >
        {renderStemContent(meta, item.id, item, tagText, false)}
      </div>
      {isSelected && (
        <div className="pointer-events-none absolute inset-1 rounded-xl border border-dashed border-[#5E715C]/80 bg-[#5E715C]/5" />
      )}
    </div>
  );
});

const VoicePlayerBar = ({ src }) => {
  const [playing, setPlaying] = useState(false);
  const [prog, setProg] = useState(0);
  const audioRef = useRef(null);
  useEffect(() => () => { if (audioRef.current) audioRef.current.pause(); }, []);
  if (!src) return null;
  const toggle = () => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) { el.play().catch(() => {}); setPlaying(true); }
    else { el.pause(); setPlaying(false); }
  };
  return (
    <div className="flex items-center gap-3 px-4 py-2.5 rounded-full bg-[#FAF7F2] border border-[#E5DDD1] shadow-sm">
      <audio
        ref={audioRef}
        src={src}
        onTimeUpdate={(e) => {
          const d = e.currentTarget.duration || 1;
          setProg(Math.min(100, (e.currentTarget.currentTime / d) * 100));
        }}
        onEnded={() => { setPlaying(false); setProg(0); }}
      />
      <button onClick={toggle} className="w-8 h-8 rounded-full bg-[#5E715C] text-white flex items-center justify-center shrink-0 hover:bg-[#4C5D4B]">
        {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
      </button>
      <div className="flex-1 min-w-[100px]">
        <div className="text-[11px] font-medium text-[#2E2A26] mb-1">Personal Voice Note</div>
        <div className="h-1.5 rounded-full bg-[#E5DDD1] overflow-hidden">
          <div className="h-full bg-[#CE938E] transition-all duration-150" style={{ width: `${prog}%` }} />
        </div>
      </div>
      <Mic className="w-4 h-4 text-[#CE938E]" />
    </div>
  );
};

// ============================================================================
// 11. ERROR BOUNDARY
// ============================================================================
class ErrorBoundary extends Component {
  constructor(props) { super(props); this.state = { hasError: false, msg: '' }; }
  static getDerivedStateFromError(err) { return { hasError: true, msg: err?.message || 'Unexpected error' }; }
  componentDidCatch() { /* handled gracefully */ }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF7F2] flex items-center justify-center p-6 text-center bc-sans">
          <div className="max-w-md bg-[#FFFDF9] border border-[#E5DDD1] rounded-3xl p-8 shadow-sm">
            <Flower2 className="w-10 h-10 text-[#CE938E] mx-auto mb-3" />
            <h2 className="bc-serif text-2xl font-semibold text-[#2E2A26] mb-2">Something went softly sideways</h2>
            <p className="text-sm text-[#746C63] mb-5">{this.state.msg}</p>
            <button
              onClick={() => {
                try { localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
                window.location.reload();
              }}
              className="px-5 py-2.5 rounded-full bg-[#5E715C] text-white text-sm font-medium hover:bg-[#4C5D4B]"
            >
              Restore Fresh Studio
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// ============================================================================
// 12. RECIPIENT GIFT VIEW (10-Step Cinematic Opening & Keepsake Stage)
// ============================================================================
const RecipientGiftView = ({ bouquet, photoDataUrl, voiceDataUrl, onBackToStudio, onSendBack, onOpenExport, onSaveToGarden, isPreview, reducedMotion }) => {
  const skipAnim = !bouquet.animateOnUnwrap || reducedMotion;
  const openTargetMs = useMemo(() => {
    if (!bouquet.openOnDate) return 0;
    const t = new Date(`${bouquet.openOnDate}T${bouquet.openOnTime || '09:00'}:00`).getTime();
    return Number.isFinite(t) ? t : 0;
  }, [bouquet.openOnDate, bouquet.openOnTime]);

  const [peeked, setPeeked] = useState(false);
  const [stage, setStage] = useState(() => (skipAnim ? 'revealed' : 'sealed'));
  const [sealCracked, setSealCracked] = useState(false);
  const [flapOpen, setFlapOpen] = useState(false);
  const [ribbonUntying, setRibbonUntying] = useState(false);
  const [letterShown, setLetterShown] = useState(skipAnim);
  const [activeBloomId, setActiveBloomId] = useState(null);
  const [tab, setTab] = useState('bouquet');
  const [hugHearts, setHugHearts] = useState([]);
  const [savedGarden, setSavedGarden] = useState(false);
  const [replyOpen, setReplyOpen] = useState(false);
  const [replyCopied, setReplyCopied] = useState(false);
  const [audioState, setAudioState] = useState(() => audioEngine.getState());
  const timersRef = useRef([]);

  const theme = VISUAL_THEMES[bouquet.theme] || VISUAL_THEMES['romantic-watercolor'];
  const backdrop = BACKDROPS[bouquet.backdrop] || BACKDROPS.linen;
  const env = ENVELOPE_COLORS[bouquet.envelopeColor] || ENVELOPE_COLORS.parchment;
  const fontCfg = FONTS[bouquet.font] || FONTS.dancing;
  const paper = PAPER_TEXTURES[bouquet.paperTexture] || PAPER_TEXTURES.cotton;
  const dark = theme.dark || backdrop.dark;

  const isLockedByDate = openTargetMs > Date.now() && !peeked && !isPreview;

  useEffect(() => {
    const unsub = audioEngine.subscribe(setAudioState);
    return () => {
      unsub();
      timersRef.current.forEach((id) => clearTimeout(id));
    };
  }, []);

  const clearChoreography = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  const handleOpenSeal = () => {
    if (stage !== 'sealed') return;
    clearChoreography();
    setSealCracked(true);
    if (bouquet.audio !== 'none' || bouquet.natureSounds?.length) {
      audioEngine.play(bouquet.audio, bouquet.customMelody, bouquet.natureSounds);
    }
    const push = (fn, ms) => timersRef.current.push(setTimeout(fn, ms));
    push(() => setFlapOpen(true), 420);
    push(() => { setStage('unwrapping'); setRibbonUntying(true); }, 1180);
    push(() => setStage('revealed'), 2050);
    push(() => setLetterShown(true), 2900);
  };

  const handleSkip = () => {
    clearChoreography();
    setSealCracked(true);
    setFlapOpen(true);
    setRibbonUntying(true);
    setStage('revealed');
    setLetterShown(true);
  };

  const handleReplay = () => {
    clearChoreography();
    setActiveBloomId(null);
    setSealCracked(false);
    setFlapOpen(false);
    setRibbonUntying(false);
    setLetterShown(false);
    setStage('sealed');
  };

  const triggerHug = () => {
    audioEngine.playHugChime();
    const idBase = Date.now();
    setHugHearts(Array.from({ length: 8 }, (_, i) => ({
      id: `${idBase}_${i}`,
      hx: `${(i - 3.5) * 26}px`,
      hy: `${-75 - (i % 3) * 35}px`,
    })));
    setTimeout(() => setHugHearts([]), 1500);
  };

  const activeStem = activeBloomId ? bouquet.items.find((i) => i.id === activeBloomId) : null;
  const activeMeta = activeStem ? BOTANICAL_REGISTRY[activeStem.type] : null;
  const usedMeanings = useMemo(() => {
    const map = new Map();
    bouquet.items.filter((i) => !i.hidden).forEach((it) => {
      const m = BOTANICAL_REGISTRY[it.type];
      if (m && !map.has(m.id)) map.set(m.id, m);
    });
    return Array.from(map.values());
  }, [bouquet.items]);

  const sortedItems = useMemo(
    () => [...bouquet.items].filter((i) => !i.hidden).sort((a, b) => (a.z || 0) - (b.z || 0)),
    [bouquet.items]
  );

  const daysUntil = isLockedByDate ? Math.max(1, Math.ceil((openTargetMs - Date.now()) / 86400000)) : 0;
  const replyText = `Thank you so much for the gorgeous "${bouquet.title}" bouquet, ${bouquet.sender}! Every flower and note made my day so special. 💐`;

  return (
    <div
      className="min-h-screen w-full relative overflow-x-hidden bc-sans flex flex-col"
      style={{ background: backdrop.css || theme.grad, color: dark ? '#F7F1E7' : '#2E2A26' }}
    >
      <AtmosphereOverlay
        mode={stage === 'sealed' ? 'gold-dust' : bouquet.atmosphere}
        dark={dark}
        reducedMotion={reducedMotion}
        compact={typeof window !== 'undefined' && window.innerWidth < 1024}
      />

      <header className="relative z-20 flex items-center justify-between px-4 sm:px-6 py-3">
        <div className="flex items-center gap-2">
          {isPreview && (
            <button
              onClick={() => { audioEngine.pause(); onBackToStudio(); }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-[#FFFDF9]/90 text-[#2E2A26] border border-[#E5DDD1] shadow-sm hover:bg-white"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Studio
            </button>
          )}
          <div className="flex items-center gap-1.5">
            <Flower2 className="w-5 h-5 text-[#CE938E]" />
            <span className="bc-serif text-xl font-semibold tracking-tight">BloomCraft</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {(bouquet.audio !== 'none' || bouquet.natureSounds?.length > 0) && (
            <button
              onClick={() => audioEngine.toggle(bouquet.audio, bouquet.customMelody, bouquet.natureSounds)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs bg-[#FFFDF9]/88 text-[#2E2A26] border border-[#E5DDD1] shadow-sm"
            >
              {audioState.playing ? <Pause className="w-3.5 h-3.5 text-[#5E715C]" /> : <Play className="w-3.5 h-3.5 text-[#5E715C]" />}
              <span className="hidden sm:inline">{AUDIO_TRACKS[bouquet.audio]?.label || 'Music'}</span>
              <span className="text-[10px] opacity-70">{audioEngine.formatTime(audioState.elapsed)}</span>
            </button>
          )}
          {stage !== 'sealed' && !skipAnim && (
            <button
              onClick={handleReplay}
              className="px-3 py-1.5 rounded-full text-xs bg-[#FFFDF9]/85 text-[#2E2A26] border border-[#E5DDD1] hover:bg-white"
            >
              Replay
            </button>
          )}
        </div>
      </header>

      {isLockedByDate ? (
        <main className="relative z-20 flex-1 flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-[#FFFDF9] text-[#2E2A26] border border-[#E5DDD1] rounded-3xl p-8 text-center shadow-xl">
            <Clock className="w-9 h-9 text-[#C4A265] mx-auto mb-3" />
            <h2 className="bc-serif text-3xl font-semibold mb-2">A gift waiting for its day</h2>
            <p className="text-sm text-[#746C63] mb-5">
              {bouquet.sender} sealed this bouquet for <strong>{bouquet.recipient}</strong> until {bouquet.openOnDate}.
            </p>
            <div className="inline-block px-5 py-2.5 rounded-full bg-[#FAF7F2] border border-[#E5DDD1] bc-serif text-2xl font-semibold text-[#5E715C] mb-6">
              {daysUntil} {daysUntil === 1 ? 'day' : 'days'} left
            </div>
            {bouquet.allowPeekEarly && (
              <div>
                <button onClick={() => setPeeked(true)} className="text-xs underline text-[#746C63] hover:text-[#2E2A26]">
                  Peek early
                </button>
              </div>
            )}
          </div>
        </main>
      ) : stage === 'sealed' ? (
        <main className="relative z-20 flex-1 flex flex-col items-center justify-center p-6 gap-6">
          <div className="text-center">
            <span className="inline-block px-3.5 py-1 rounded-full text-xs tracking-wide uppercase bg-[#FFFDF9]/80 text-[#5E715C] border border-[#E5DDD1] mb-3">
              Special Delivery
            </span>
            <h1 className="bc-serif text-3xl sm:text-4xl font-medium">For {bouquet.recipient}</h1>
            <p className="text-sm opacity-75 mt-1">From {bouquet.sender}</p>
          </div>

          <div className="relative w-full max-w-[360px] h-[240px]" style={{ perspective: '1000px' }}>
            <div
              className="absolute -inset-4 rounded-[36px] blur-2xl pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(206,147,142,0.34), transparent 70%)',
                animationName: 'bcEnvelopeGlow',
                animationDuration: '3.6s',
                animationTimingFunction: 'ease-in-out',
                animationIterationCount: 'infinite',
              }}
            />
            <div
              className="relative w-full h-full rounded-2xl shadow-2xl border overflow-hidden"
              style={{ backgroundColor: env.body, borderColor: env.line }}
            >
              <div className="absolute top-3 right-3 flex flex-col items-end opacity-80 pointer-events-none">
                <div className="w-11 h-14 border-2 border-dashed flex flex-col items-center justify-center rounded-sm bg-[#FFFDF9]/65" style={{ borderColor: env.line }}>
                  <span className="text-base">🌸</span>
                  <span className="text-[7px] uppercase tracking-wider text-[#5E564E]">Love Mail</span>
                </div>
                {bouquet.postmarkCity && (
                  <span className="text-[9px] bc-serif italic mt-1" style={{ color: env.ink }}>
                    {bouquet.postmarkCity}
                  </span>
                )}
              </div>
              <div
                className="absolute inset-x-0 top-0 h-[132px] origin-top"
                style={{
                  backgroundColor: env.flap,
                  borderBottom: `1px solid ${env.line}`,
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  transform: flapOpen ? 'rotateX(165deg)' : 'rotateX(0deg)',
                  transition: 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)',
                  zIndex: 10,
                }}
              />
              <svg viewBox="0 0 360 240" className="absolute inset-0 w-full h-full pointer-events-none">
                <path d="M0 240 L180 124 L360 240" fill="none" stroke={env.line} strokeWidth="1.2" opacity="0.85" />
                <path d="M0 0 L180 128 L360 0" fill="none" stroke={env.line} strokeWidth="1.2" opacity="0.6" />
              </svg>
              <div className="absolute bottom-5 inset-x-0 text-center px-4" style={{ color: env.ink }}>
                <p className="bc-serif italic text-xl leading-tight">For {bouquet.recipient}</p>
                <p className="text-[11px] opacity-75 mt-0.5">{bouquet.title}</p>
              </div>
              <button
                onClick={handleOpenSeal}
                aria-label="Tap wax seal to open bouquet"
                className="absolute left-1/2 top-[118px] -translate-x-1/2 -translate-y-1/2 z-20 rounded-full focus:outline-none focus:ring-4 focus:ring-[#CE938E]/50 hover:scale-105 transition-transform"
              >
                <WaxSealSVG
                  colorId={bouquet.sealColor}
                  emblem={bouquet.sealEmblem}
                  monogram={bouquet.sealMonogram || `${(bouquet.sender || 'B')[0]}${(bouquet.recipient || '')[0] || ''}`}
                  size={78}
                  cracked={sealCracked}
                />
              </button>
            </div>
          </div>

          <div className="flex flex-col items-center gap-2">
            <button onClick={handleOpenSeal} className="px-6 py-2.5 rounded-full bg-[#5E715C] text-white text-sm font-medium shadow-md hover:bg-[#4C5D4B] transition">
              Tap wax seal to open
            </button>
            <button onClick={handleSkip} className="flex items-center gap-1 text-xs opacity-70 hover:opacity-100">
              <SkipForward className="w-3 h-3" /> Skip animation
            </button>
          </div>
        </main>
      ) : (
        <main className="relative z-20 flex-1 max-w-4xl mx-auto w-full px-4 pb-16 pt-2 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs bg-[#FFFDF9]/90 text-[#5E715C] border border-[#E5DDD1] shadow-sm mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C4A265]" />
            <span>{bouquet.sender} sent you a gift!</span>
          </div>
          <h1 className="bc-serif text-3xl sm:text-4xl font-medium text-center mb-4">{bouquet.title}</h1>

          <div className="flex items-center gap-1 p-1 rounded-full bg-[#FFFDF9]/85 border border-[#E5DDD1] mb-4">
            <button
              onClick={() => setTab('bouquet')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition ${tab === 'bouquet' ? 'bg-[#5E715C] text-white' : 'text-[#5E564E] hover:bg-[#F4EFE6]'}`}
            >
              Your Bouquet
            </button>
            <button
              onClick={() => setTab('meanings')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition ${tab === 'meanings' ? 'bg-[#5E715C] text-white' : 'text-[#5E564E] hover:bg-[#F4EFE6]'}`}
            >
              Flower Meanings ({usedMeanings.length})
            </button>
          </div>

          {tab === 'bouquet' ? (
            <>
              <div className="relative flex flex-col sm:flex-row items-center sm:items-end justify-center gap-2 sm:gap-4 w-full max-w-[560px]">
                <div className="relative w-[360px] h-[400px] shrink-0 origin-top scale-[0.8] min-[375px]:scale-[0.88] sm:scale-100 -mb-16 min-[375px]:-mb-10 sm:mb-0">
                  {bouquet.containerMode === 'vase'
                    ? <div className="absolute inset-0 z-0"><VaseBackSVG vaseId={bouquet.vase} /></div>
                    : <div className="absolute inset-0 z-0"><BackWrapSVG wrapId={bouquet.wrap} /></div>}
                  <div className="absolute inset-0 z-[2] pointer-events-none">
                    <ConvergingStemsSVG items={bouquet.items} containerMode={bouquet.containerMode} bloomActive={!skipAnim} />
                  </div>
                  {sortedItems.map((it, idx) => {
                    const meta = BOTANICAL_REGISTRY[it.type];
                    if (!meta) return null;
                    return (
                      <BotanicalStemLayer
                        key={it.id}
                        item={it}
                        meta={meta}
                        isSelected={activeBloomId === it.id}
                        breeze={bouquet.breeze}
                        tagText={bouquet.tagText}
                        bloomDelay={!skipAnim ? Math.min(idx * 0.09, 1.4) : null}
                        isInteractive={false}
                        onClick={(e) => { e.stopPropagation(); setActiveBloomId(activeBloomId === it.id ? null : it.id); }}
                      />
                    );
                  })}
                  {bouquet.containerMode === 'vase'
                    ? <div className="absolute inset-0 z-[105] pointer-events-none"><VaseFrontSVG vaseId={bouquet.vase} /></div>
                    : <div className="absolute inset-0 z-[105] pointer-events-none"><FrontWrapSVG wrapId={bouquet.wrap} /></div>}
                  {bouquet.containerMode !== 'vase' && bouquet.showRibbon !== false && (
                    <div className="absolute inset-0 z-[110] pointer-events-none">
                      <RibbonBowSVG ribbonId={bouquet.ribbon} ribbonText={bouquet.ribbonText} untying={stage === 'unwrapping' && !ribbonUntying} />
                    </div>
                  )}

                  {activeMeta && (
                    <div className="absolute left-1/2 bottom-4 -translate-x-1/2 z-[140] w-[260px] bg-[#FFFDF9] text-[#2E2A26] border border-[#E5DDD1] rounded-2xl p-3.5 shadow-xl text-center">
                      <button onClick={() => setActiveBloomId(null)} className="absolute top-2 right-2 p-1 text-[#746C63] hover:text-[#2E2A26]">
                        <X className="w-3.5 h-3.5" />
                      </button>
                      <p className="text-[10px] uppercase tracking-wider text-[#5E715C] font-semibold">{activeMeta.name}</p>
                      <p className="bc-serif italic text-lg text-[#2E2A26] mt-0.5">“{activeMeta.meaning}”</p>
                      <p className="text-xs text-[#746C63] mt-1">{activeMeta.description}</p>
                    </div>
                  )}
                </div>

                {bouquet.companion && bouquet.companion !== 'none' && (
                  <div className="mt-2 sm:mt-0 sm:mb-8">
                    <CompanionGiftBadge id={bouquet.companion} caption={bouquet.photoCaption} />
                  </div>
                )}
              </div>

              <p className="text-[11px] px-3 py-1 rounded-full bg-[#FFFDF9]/80 text-[#5E564E] border border-[#E5DDD1] mt-2 mb-6">
                Tap any flower to read its meaning
              </p>

              <div
                className="relative max-w-lg w-full rounded-2xl p-7 sm:p-9 shadow-xl border -rotate-[0.6deg] text-[#2E2A26]"
                style={{
                  backgroundColor: paper.bg,
                  backgroundImage: paper.pattern,
                  borderColor: paper.border,
                  opacity: letterShown ? 1 : 0,
                  transform: letterShown ? 'translateY(0) rotate(-0.6deg)' : 'translateY(18px) rotate(0deg)',
                  transition: 'opacity 0.9s ease, transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <BotanicalCornerFrame style={bouquet.cardBorder} className="w-16 h-16 absolute top-2 left-2 opacity-80" />
                <BotanicalCornerFrame style={bouquet.cardBorder} className="w-16 h-16 absolute top-2 right-2 -scale-x-100 opacity-80" />
                <div
                  className="whitespace-pre-line leading-relaxed text-xl sm:text-2xl"
                  style={{
                    fontFamily: fontCfg.css,
                    fontStyle: fontCfg.italic ? 'italic' : 'normal',
                    textAlign: bouquet.align || 'center',
                    color: bouquet.inkColor || '#2E2A26',
                    animationName: letterShown && !skipAnim ? 'bcInkReveal' : undefined,
                    animationDuration: '1.8s',
                    animationTimingFunction: 'ease-out',
                    animationFillMode: 'both',
                  }}
                >
                  {bouquet.note}
                </div>
                <p
                  className="mt-5 text-lg font-medium"
                  style={{ fontFamily: fontCfg.css, textAlign: bouquet.align || 'center', color: bouquet.inkColor || '#2E2A26' }}
                >
                  {bouquet.signature || `With love, ${bouquet.sender}`}
                </p>
              </div>

              {(photoDataUrl || voiceDataUrl) && (
                <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-5 w-full max-w-lg">
                  {photoDataUrl && (
                    <div className="bg-[#FFFDF9] p-2.5 pb-6 rounded-sm border border-[#E5DDD1] shadow-lg rotate-[1.4deg] max-w-[180px]">
                      <img src={photoDataUrl} alt="Attached memory" className="w-full h-36 object-cover rounded-[2px]" />
                      <p className="bc-serif italic text-xs text-center text-[#5E564E] mt-2">{bouquet.photoCaption}</p>
                    </div>
                  )}
                  {voiceDataUrl && <VoicePlayerBar src={voiceDataUrl} />}
                </div>
              )}
            </>
          ) : (
            <div className="w-full max-w-2xl bg-[#FFFDF9] text-[#2E2A26] border border-[#E5DDD1] rounded-3xl p-6 sm:p-8 shadow-lg">
              <h2 className="bc-serif text-2xl font-semibold text-center mb-1">Inside This Bouquet</h2>
              <p className="text-xs text-[#746C63] text-center mb-6">Every stem was chosen with meaning</p>
              <div className="grid sm:grid-cols-2 gap-3.5">
                {usedMeanings.map((m) => (
                  <div key={m.id} className="flex items-center gap-3 p-3 rounded-2xl bg-[#FAF7F2] border border-[#E5DDD1]">
                    <div className="w-12 h-14 shrink-0">{m.render(`gl_${m.id}`)}</div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#2E2A26]">{m.name}</p>
                      <p className="bc-serif italic text-sm text-[#5E715C]">“{m.meaning}”</p>
                      <p className="text-[11px] text-[#746C63] leading-snug">{m.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(bouquet.audio !== 'none' || bouquet.natureSounds?.length > 0) && (
            <div className="mt-8 flex items-center gap-3 px-4 py-2.5 rounded-full bg-[#FFFDF9]/92 text-[#2E2A26] border border-[#E5DDD1] shadow-md">
              <button
                onClick={() => audioEngine.toggle(bouquet.audio, bouquet.customMelody, bouquet.natureSounds)}
                className="w-9 h-9 rounded-full bg-[#5E715C] text-white flex items-center justify-center hover:bg-[#4C5D4B]"
              >
                {audioState.playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
              </button>
              <div className="flex items-end gap-0.5 h-5 px-1">
                {[0, 1, 2, 3, 4].map((i) => (
                  <span
                    key={i}
                    className="w-1 rounded-full bg-[#CE938E]"
                    style={{
                      height: audioState.playing ? '70%' : '26%',
                      animationName: audioState.playing ? 'bcWaveBar' : undefined,
                      animationDuration: `${0.7 + i * 0.14}s`,
                      animationTimingFunction: 'ease-in-out',
                      animationIterationCount: 'infinite',
                      animationDelay: `${i * 0.08}s`,
                    }}
                  />
                ))}
              </div>
              <div className="text-xs pr-1">
                <p className="font-medium leading-none">{AUDIO_TRACKS[bouquet.audio]?.label || 'Ambient'}</p>
                <p className="text-[10px] text-[#746C63] mt-0.5">{audioEngine.formatTime(audioState.elapsed)}</p>
              </div>
              <button onClick={() => audioEngine.setMuted(!audioState.muted)} className="p-1.5 text-[#746C63] hover:text-[#2E2A26]">
                {audioState.muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>
          )}

          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5 relative">
            {hugHearts.map((h) => (
              <span
                key={h.id}
                className="pointer-events-none absolute text-xl"
                style={{
                  '--hx': h.hx, '--hy': h.hy,
                  animationName: 'bcHugBurst',
                  animationDuration: '1.3s',
                  animationTimingFunction: 'ease-out',
                  animationFillMode: 'forwards',
                }}
              >
                🤍
              </span>
            ))}
            <button onClick={triggerHug} className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#FFFDF9] text-[#2E2A26] border border-[#E5DDD1] text-xs font-medium shadow-sm hover:bg-[#FCF2F1]">
              <Heart className="w-3.5 h-3.5 text-[#CE938E]" /> Send a Hug
            </button>
            <button
              onClick={() => { onSaveToGarden(bouquet); setSavedGarden(true); }}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#FFFDF9] text-[#2E2A26] border border-[#E5DDD1] text-xs font-medium shadow-sm hover:bg-[#F4EFE6]"
            >
              <Bookmark className="w-3.5 h-3.5 text-[#5E715C]" /> {savedGarden ? 'Saved!' : 'Save to Garden'}
            </button>
            <button onClick={onOpenExport} className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#FFFDF9] text-[#2E2A26] border border-[#E5DDD1] text-xs font-medium shadow-sm hover:bg-[#F4EFE6]">
              <Download className="w-3.5 h-3.5" /> Keepsake Card
            </button>
            <button onClick={() => setReplyOpen(true)} className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#FFFDF9] text-[#2E2A26] border border-[#E5DDD1] text-xs font-medium shadow-sm hover:bg-[#F4EFE6]">
              <MessageCircle className="w-3.5 h-3.5" /> Say Thanks
            </button>
            <button onClick={onSendBack} className="flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#5E715C] text-white text-xs font-medium shadow-md hover:bg-[#4C5D4B]">
              <Send className="w-3.5 h-3.5" /> Send a Bouquet Back
            </button>
          </div>
        </main>
      )}

      {replyOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setReplyOpen(false)}>
          <div className="max-w-md w-full bg-[#FFFDF9] text-[#2E2A26] border border-[#E5DDD1] rounded-3xl p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="bc-serif text-2xl font-semibold">Say Thanks to {bouquet.sender}</h3>
              <button onClick={() => setReplyOpen(false)}><X className="w-4 h-4" /></button>
            </div>
            <p className="text-sm text-[#5E564E] bg-[#FAF7F2] border border-[#E5DDD1] rounded-2xl p-4 mb-4">{replyText}</p>
            <div className="flex gap-2">
              <button
                onClick={() => { navigator.clipboard?.writeText(replyText); setReplyCopied(true); setTimeout(() => setReplyCopied(false), 2000); }}
                className="flex-1 py-2.5 rounded-full bg-[#5E715C] text-white text-xs font-medium"
              >
                {replyCopied ? 'Copied!' : 'Copy Message'}
              </button>
              <a
                href={`mailto:?subject=${encodeURIComponent(`Thank you for ${bouquet.title}!`)}&body=${encodeURIComponent(replyText)}`}
                className="px-4 py-2.5 rounded-full border border-[#E5DDD1] text-xs font-medium flex items-center gap-1"
              >
                <Mail className="w-3.5 h-3.5" /> Email
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 13. HIGH-RES KEEPSAKE EXPORT ENGINE (PNG, PDF, QR & WebM VIDEO KEEPSAKE)
// ============================================================================
const EXPORT_FORMATS = {
  portrait: { id: 'portrait', label: 'Portrait 3:4', w: 900, h: 1200 },
  story: { id: 'story', label: 'Story 9:16', w: 720, h: 1280 },
  square: { id: 'square', label: 'Square 1:1', w: 1000, h: 1000 },
  landscape: { id: 'landscape', label: 'Landscape 16:9', w: 1280, h: 720 },
  meanings: { id: 'meanings', label: 'Meaning Card', w: 900, h: 1200 },
};

function wrapCanvasLines(ctx, text, maxWidth) {
  const paragraphs = String(text || '').split('\n');
  const lines = [];
  for (const para of paragraphs) {
    const words = para.split(/\s+/).filter(Boolean);
    if (!words.length) {
      lines.push('');
      continue;
    }
    let current = words[0];
    for (let i = 1; i < words.length; i++) {
      const test = `${current} ${words[i]}`;
      if (ctx.measureText(test).width <= maxWidth) current = test;
      else {
        lines.push(current);
        current = words[i];
      }
    }
    lines.push(current);
  }
  return lines;
}

function loadSvgElementToImage(svgEl) {
  return new Promise((resolve, reject) => {
    if (!svgEl) { reject(new Error('Missing vector artwork.')); return; }
    const serialized = new XMLSerializer().serializeToString(svgEl);
    const blob = new Blob([serialized], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const img = new window.Image();
    img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
    img.onerror = (err) => { URL.revokeObjectURL(url); reject(err); };
    img.src = url;
  });
}

function drawCanvasBorder(ctx, w, h, pad) {
  ctx.strokeStyle = '#C4A265';
  ctx.lineWidth = 2;
  ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
  ctx.strokeStyle = 'rgba(94, 113, 92, 0.48)';
  ctx.lineWidth = 1;
  ctx.strokeRect(pad + 8, pad + 8, w - (pad + 8) * 2, h - (pad + 8) * 2);
}

async function renderKeepsakeCanvas({ bouquet, format, transparent, bouquetImg, qrImg, swayDeg = 0, petalT = null }) {
  if (document.fonts?.ready) {
    try { await document.fonts.ready; } catch { /* ignore */ }
  }
  const spec = EXPORT_FORMATS[format] || EXPORT_FORMATS.portrait;
  const { w, h } = spec;
  const canvas = document.createElement('canvas');
  canvas.width = w * 2;
  canvas.height = h * 2;
  const ctx = canvas.getContext('2d');
  ctx.scale(2, 2);

  if (!transparent || format === 'meanings') {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#FFFDF9');
    grad.addColorStop(0.55, '#FAF7F2');
    grad.addColorStop(1, '#F2EAE0');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    drawCanvasBorder(ctx, w, h, 24);
  }

  const fontCfg = FONTS[bouquet.font] || FONTS.dancing;
  const noteFont = `${fontCfg.italic ? 'italic ' : ''}${format === 'landscape' ? 28 : 30}px ${fontCfg.css}`;
  const textAlign = bouquet.align || 'center';

  if (format === 'meanings') {
    const unique = [];
    const seen = new Set();
    bouquet.items.filter((i) => !i.hidden).forEach((it) => {
      const m = BOTANICAL_REGISTRY[it.type];
      if (m && !seen.has(m.id)) { seen.add(m.id); unique.push(m); }
    });
    ctx.fillStyle = '#5E715C';
    ctx.textAlign = 'center';
    ctx.font = "600 13px 'Inter', sans-serif";
    ctx.fillText('FLORIOGRAPHY GUIDE', w / 2, 82);
    ctx.fillStyle = '#2E2A26';
    ctx.font = "600 42px 'Cormorant Garamond', Georgia, serif";
    ctx.fillText('Meanings Inside This Bouquet', w / 2, 130);
    ctx.font = "italic 21px 'Cormorant Garamond', Georgia, serif";
    ctx.fillStyle = '#746C63';
    ctx.fillText(bouquet.title, w / 2, 162);

    const cols = unique.length > 8 ? 2 : 1;
    const colW = cols === 2 ? (w - 130) / 2 : w - 160;
    const startX = cols === 2 ? 56 : 80;
    const startY = 212;
    const rowH = cols === 2 ? 96 : Math.min(92, (h - 330) / Math.max(1, unique.length));
    unique.slice(0, cols === 2 ? 16 : 9).forEach((m, idx) => {
      const col = cols === 2 ? idx % 2 : 0;
      const row = cols === 2 ? Math.floor(idx / 2) : idx;
      const x = startX + col * (colW + 18);
      const y = startY + row * rowH;
      ctx.fillStyle = 'rgba(255,253,249,0.85)';
      ctx.strokeStyle = '#E5DDD1';
      ctx.lineWidth = 1;
      ctx.fillRect(x, y, colW, rowH - 12);
      ctx.strokeRect(x, y, colW, rowH - 12);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#2E2A26';
      ctx.font = "600 15px 'Inter', sans-serif";
      ctx.fillText(m.name, x + 16, y + 26);
      ctx.fillStyle = '#5E715C';
      ctx.font = "italic 20px 'Cormorant Garamond', Georgia, serif";
      ctx.fillText(`“${m.meaning}”`, x + 16, y + 50);
      ctx.fillStyle = '#746C63';
      ctx.font = "400 12px 'Inter', sans-serif";
      const dLines = wrapCanvasLines(ctx, m.description, colW - 32);
      if (dLines[0]) ctx.fillText(dLines[0], x + 16, y + 70);
    });

    ctx.textAlign = 'center';
    ctx.fillStyle = '#746C63';
    ctx.font = "italic 16px 'Cormorant Garamond', Georgia, serif";
    ctx.fillText(`Sent with love by ${bouquet.sender} • BloomCraft`, w / 2, h - 54);
    return canvas;
  }

  // Optional gentle drifting petals for animated video frames
  if (petalT !== null && !transparent) {
    for (let i = 0; i < 12; i++) {
      const px = ((i * 97 + petalT * (30 + (i % 4) * 14)) % (w + 40)) - 20;
      const py = ((i * 113 + petalT * (55 + (i % 5) * 16)) % (h + 40)) - 20;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(petalT * 1.4 + i);
      ctx.fillStyle = i % 2 === 0 ? 'rgba(242,198,198,0.62)' : 'rgba(251,230,206,0.58)';
      ctx.beginPath();
      ctx.ellipse(0, 0, 8, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  const drawBouquetAt = (bx, by, bw, bh) => {
    if (!bouquetImg) return;
    ctx.save();
    ctx.translate(bx + bw / 2, by + bh * 0.88);
    ctx.rotate((swayDeg * Math.PI) / 180);
    ctx.drawImage(bouquetImg, -bw / 2, -bh * 0.88, bw, bh);
    ctx.restore();
  };

  if (format === 'landscape') {
    drawBouquetAt(58, 70, 520, 578);
    ctx.fillStyle = '#5E715C';
    ctx.textAlign = 'left';
    ctx.font = "600 12px 'Inter', sans-serif";
    ctx.fillText('A BOUQUET CHOSEN FOR YOU', 618, 128);
    ctx.fillStyle = '#2E2A26';
    ctx.font = "600 44px 'Cormorant Garamond', Georgia, serif";
    ctx.fillText(bouquet.title, 618, 180, 580);

    ctx.fillStyle = bouquet.inkColor || '#2E2A26';
    ctx.font = noteFont;
    ctx.textAlign = textAlign === 'center' ? 'left' : textAlign;
    const tx = textAlign === 'right' ? 1190 : 618;
    const lines = wrapCanvasLines(ctx, bouquet.note, 560).slice(0, 8);
    lines.forEach((ln, idx) => ctx.fillText(ln, tx, 260 + idx * 40));

    ctx.font = `600 28px ${fontCfg.css}`;
    ctx.fillText(bouquet.signature || `With love, ${bouquet.sender}`, tx, Math.min(590, 286 + lines.length * 40));

    if (qrImg) {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(1086, 540, 122, 122);
      ctx.drawImage(qrImg, 1094, 548, 106, 106);
      ctx.fillStyle = '#746C63';
      ctx.textAlign = 'right';
      ctx.font = "400 12px 'Inter', sans-serif";
      ctx.fillText('Scan to open interactive gift', 1072, 616);
      ctx.fillText('with music & flower meanings', 1072, 634);
    }
    ctx.fillStyle = '#746C63';
    ctx.textAlign = 'left';
    ctx.font = "italic 16px 'Cormorant Garamond', Georgia, serif";
    ctx.fillText(`From ${bouquet.sender} • Created on BloomCraft`, 618, 650);
    return canvas;
  }

  // Portrait / Story / Square layout
  const isSquare = format === 'square';
  const isStory = format === 'story';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#2E2A26';
  ctx.font = `600 ${isSquare ? 34 : 38}px 'Cormorant Garamond', Georgia, serif`;
  ctx.fillText('A Bouquet Chosen Especially For You', w / 2, isSquare ? 78 : 96, w - 100);

  const bW = isSquare ? 420 : isStory ? 480 : 510;
  const bH = Math.round(bW * (400 / 360));
  drawBouquetAt((w - bW) / 2, isSquare ? 104 : isStory ? 132 : 122, bW, bH);

  const noteTop = (isSquare ? 104 : isStory ? 132 : 122) + bH + (isSquare ? 26 : 36);
  const notePad = 86;
  const maxLines = isSquare ? 4 : isStory ? 7 : 6;
  ctx.font = noteFont;
  const lines = wrapCanvasLines(ctx, bouquet.note, w - notePad * 2).slice(0, maxLines);

  if (!transparent) {
    const boxH = Math.max(150, lines.length * 40 + 82);
    ctx.fillStyle = (PAPER_TEXTURES[bouquet.paperTexture] || PAPER_TEXTURES.cotton).bg;
    ctx.strokeStyle = '#E5DDD1';
    ctx.lineWidth = 1.4;
    ctx.fillRect(notePad - 24, noteTop - 22, w - (notePad - 24) * 2, boxH);
    ctx.strokeRect(notePad - 24, noteTop - 22, w - (notePad - 24) * 2, boxH);
  }

  ctx.fillStyle = bouquet.inkColor || '#2E2A26';
  ctx.textAlign = textAlign;
  const tx = textAlign === 'left' ? notePad : textAlign === 'right' ? w - notePad : w / 2;
  lines.forEach((ln, idx) => ctx.fillText(ln, tx, noteTop + 18 + idx * 40));

  ctx.font = `600 28px ${fontCfg.css}`;
  ctx.fillText(bouquet.signature || `With love, ${bouquet.sender}`, tx, noteTop + 36 + lines.length * 40);

  const footY = h - (isSquare ? 118 : 138);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#5E564E';
  ctx.font = "italic 18px 'Cormorant Garamond', Georgia, serif";
  ctx.fillText(`Sent with love by ${bouquet.sender}`, 58, footY + 38);
  ctx.font = "400 13px 'Inter', sans-serif";
  ctx.fillStyle = '#746C63';
  ctx.fillText('Created on BloomCraft', 58, footY + 60);
  if (qrImg) {
    const qSize = isSquare ? 82 : 96;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(w - qSize - 62, footY - 8, qSize + 12, qSize + 12);
    ctx.drawImage(qrImg, w - qSize - 56, footY - 2, qSize, qSize);
    ctx.textAlign = 'right';
    ctx.font = "400 11px 'Inter', sans-serif";
    ctx.fillStyle = '#746C63';
    ctx.fillText('Scan to open bouquet & music', w - 56, footY + qSize + 20);
  }
  return canvas;
}

// ============================================================================
// 14. MODALS (Export & Share, Collection, Smart Generator, Hosting Settings)
// ============================================================================
const ExportModal = ({ open, onClose, bouquet, settings, photoDataUrl, voiceDataUrl, onOpenSettings, showToast }) => {
  const [format, setFormat] = useState('portrait');
  const [transparent, setTransparent] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [encryptedPkg, setEncryptedPkg] = useState({ snap: '', bundle: '' });
  const [busy, setBusy] = useState('');
  const [scheduleStatus, setScheduleStatus] = useState('');

  const snapshot = useMemo(() => JSON.stringify(stripDefaultsForShare(bouquet)), [bouquet]);
  const isLocked = Boolean(bouquet.requirePasscode);
  const hasFreshEncrypted = isLocked && encryptedPkg.snap === snapshot && Boolean(encryptedPkg.bundle);
  const shareInfo = useMemo(
    () => encodeBouquetToUrl(bouquet, hasFreshEncrypted ? encryptedPkg.bundle : null, settings),
    [bouquet, hasFreshEncrypted, encryptedPkg.bundle, settings]
  );
  const canExposeShare = !isLocked || hasFreshEncrypted;

  if (!open) return null;

  const generateEncryptedLink = async () => {
    if (!passcode.trim()) { showToast('Enter a passcode first.'); return; }
    setBusy('encrypt');
    try {
      const bundle = await encryptJsonPayload(stripDefaultsForShare(bouquet), passcode.trim());
      setEncryptedPkg({ snap: snapshot, bundle });
      showToast('Encrypted link ready!');
    } catch (err) {
      showToast(err?.message || 'Could not encrypt link.');
    } finally {
      setBusy('');
    }
  };

  const handleCopyLink = async () => {
    if (!canExposeShare) { showToast('Generate the encrypted link first.'); return; }
    try {
      await navigator.clipboard?.writeText(shareInfo.url);
      showToast('Share link copied!');
    } catch {
      showToast('Copy failed — select the link manually.');
    }
  };

  const handleDownloadPng = async () => {
    setBusy('png');
    try {
      const bImg = await loadSvgElementToImage(document.getElementById('bc-export-bouquet-svg'));
      let qImg = null;
      if (canExposeShare && format !== 'meanings') {
        const qEl = document.getElementById('bc-export-qr-svg');
        if (qEl) qImg = await loadSvgElementToImage(qEl).catch(() => null);
      }
      const canvas = await renderKeepsakeCanvas({ bouquet, format, transparent, bouquetImg: bImg, qrImg: qImg });
      const a = document.createElement('a');
      a.download = `${(bouquet.title || 'BloomCraft').replace(/[^a-z0-9]/gi, '_')}-${format}.png`;
      a.href = canvas.toDataURL('image/png');
      a.click();
      showToast('Saved high-res PNG!');
    } catch {
      showToast('Could not export PNG.');
    } finally {
      setBusy('');
    }
  };

  const handleDownloadVideo = async () => {
    if (typeof MediaRecorder === 'undefined') {
      showToast('Video export is not supported in this browser.');
      return;
    }
    setBusy('video');
    try {
      const bImg = await loadSvgElementToImage(document.getElementById('bc-export-bouquet-svg'));
      const qEl = document.getElementById('bc-export-qr-svg');
      const qImg = canExposeShare && qEl ? await loadSvgElementToImage(qEl).catch(() => null) : null;
      const spec = EXPORT_FORMATS[format] || EXPORT_FORMATS.portrait;
      const recCanvas = document.createElement('canvas');
      recCanvas.width = spec.w;
      recCanvas.height = spec.h;
      const rCtx = recCanvas.getContext('2d');
      const stream = recCanvas.captureStream(24);
      const audioStream = bouquet.audio !== 'none' ? audioEngine.attachMediaStream() : null;
      if (audioStream) {
        audioEngine.play(bouquet.audio, bouquet.customMelody, bouquet.natureSounds);
        audioStream.getAudioTracks().forEach((tr) => stream.addTrack(tr));
      }
      const mime = MediaRecorder.isTypeSupported('video/webm;codecs=vp9,opus')
        ? 'video/webm;codecs=vp9,opus'
        : 'video/webm';
      const recorder = new MediaRecorder(stream, { mimeType: mime });
      const chunks = [];
      recorder.ondataavailable = (ev) => { if (ev.data.size) chunks.push(ev.data); };
      const done = new Promise((resolve) => { recorder.onstop = resolve; });
      recorder.start();
      const start = performance.now();
      const durMs = 4200;
      while (performance.now() - start < durMs) {
        const t = (performance.now() - start) / 1000;
        const sway = Math.sin(t * 2.1) * 1.9;
        const frame = await renderKeepsakeCanvas({ bouquet, format, transparent: false, bouquetImg: bImg, qrImg: qImg, swayDeg: sway, petalT: t });
        rCtx.clearRect(0, 0, spec.w, spec.h);
        rCtx.drawImage(frame, 0, 0, spec.w, spec.h);
        await new Promise((r) => setTimeout(r, 42));
      }
      recorder.stop();
      await done;
      if (audioStream) audioEngine.pause();
      const blob = new Blob(chunks, { type: 'video/webm' });
      const a = document.createElement('a');
      a.download = `${(bouquet.title || 'BloomCraft').replace(/[^a-z0-9]/gi, '_')}.webm`;
      a.href = URL.createObjectURL(blob);
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      showToast('Saved animated video keepsake!');
    } catch {
      showToast('Video export could not finish in this browser.');
    } finally {
      setBusy('');
    }
  };

  const handleDownloadQrSvg = () => {
    const qEl = document.getElementById('bc-export-qr-svg');
    if (!qEl || !canExposeShare) { showToast('Generate a shareable link first.'); return; }
    const serialized = new XMLSerializer().serializeToString(qEl);
    const a = document.createElement('a');
    a.download = 'BloomCraft-QR.svg';
    a.href = URL.createObjectURL(new Blob([serialized], { type: 'image/svg+xml' }));
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  };

  const handleExportBundle = async () => {
    if (isLocked && !passcode.trim()) {
      showToast('Enter a passcode to lock the .bloomcraft file.');
      return;
    }
    setBusy('bundle');
    try {
      const inner = {
        app: 'bloomcraft', v: 1,
        bouquet: stripDefaultsForShare(bouquet),
        photoDataUrl: photoDataUrl || null,
        voiceDataUrl: voiceDataUrl || null,
      };
      const out = isLocked
        ? { app: 'bloomcraft', v: 1, encrypted: true, bundle: await encryptJsonPayload(inner, passcode.trim()) }
        : inner;
      const a = document.createElement('a');
      a.download = `${(bouquet.title || 'BloomCraft').replace(/[^a-z0-9]/gi, '_')}.bloomcraft`;
      a.href = URL.createObjectURL(new Blob([JSON.stringify(out)], { type: 'application/json' }));
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1500);
      showToast('Downloaded .bloomcraft gift file!');
    } catch {
      showToast('Could not create gift bundle.');
    } finally {
      setBusy('');
    }
  };

  const handleScheduleViaBackend = async () => {
    if (!settings?.backendUrl) {
      setScheduleStatus('Connect a private backend API in Hosting Settings to enable automated email delivery.');
      return;
    }
    if (!canExposeShare) {
      setScheduleStatus('Generate your encrypted share link first.');
      return;
    }
    setBusy('schedule');
    try {
      const res = await fetch(`${settings.backendUrl}/schedule`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(settings.backendAnonKey ? { Authorization: `Bearer ${settings.backendAnonKey}` } : {}),
        },
        body: JSON.stringify({
          title: bouquet.title,
          recipient: bouquet.recipient,
          sendAt: `${bouquet.openOnDate}T${bouquet.openOnTime || '09:00'}:00`,
          timezone: bouquet.openOnTz,
          giftUrl: shareInfo.url,
          idempotencyKey: `bc-${snapshot.length}-${bouquet.openOnDate}`,
        }),
      });
      if (!res.ok) throw new Error(`Server returned ${res.status}`);
      setScheduleStatus('Scheduled with your delivery server.');
    } catch (err) {
      setScheduleStatus(`Could not reach backend: ${err?.message || 'Error'}`);
    } finally {
      setBusy('');
    }
  };

  const kb = (shareInfo.bytes / 1024).toFixed(1);
  const waHref = `https://wa.me/?text=${encodeURIComponent(`I made you a virtual bouquet on BloomCraft! Tap to unwrap it: ${shareInfo.url}`)}`;

  return (
    <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto" onClick={onClose}>
      <div className="max-w-4xl w-full bg-[#FFFDF9] border border-[#E5DDD1] rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row max-h-[92vh]" onClick={(e) => e.stopPropagation()}>
        {/* Left: Printable Keepsake Preview */}
        <div className="lg:w-[48%] bg-[#F4EFE6] p-4 sm:p-6 flex flex-col items-center justify-center overflow-y-auto gap-3">
          <div id="bloomcraft-print-area" className="w-full max-w-[300px] bg-[#FFFDF9] border border-[#E5DDD1] p-4 rounded-xl shadow-lg text-center flex flex-col items-center relative">
            <BotanicalCornerFrame style={bouquet.cardBorder} className="w-10 h-10 absolute top-1.5 left-1.5 opacity-80" />
            <BotanicalCornerFrame style={bouquet.cardBorder} className="w-10 h-10 absolute top-1.5 right-1.5 -scale-x-100 opacity-80" />
            <p className="bc-serif text-lg font-semibold text-[#2E2A26] mt-2 leading-tight">A Bouquet Chosen Especially For You</p>
            <div className="w-[210px] h-[233px] my-1">
              <ExportBouquetSVG id="bc-export-bouquet-svg" bouquet={bouquet} width={210} height={233} />
            </div>
            <p
              className="text-base leading-snug line-clamp-3 px-2"
              style={{ fontFamily: (FONTS[bouquet.font] || FONTS.dancing).css, color: bouquet.inkColor }}
            >
              {bouquet.note}
            </p>
            <div className="w-full flex items-center justify-between mt-3 pt-2.5 border-t border-[#E5DDD1]/80 gap-2">
              <div className="text-left text-[9.5px] text-[#746C63]">
                <p className="bc-serif italic text-[11px] text-[#2E2A26]">Sent by {bouquet.sender}</p>
                <p>BloomCraft</p>
              </div>
              {canExposeShare ? (
                <div className="p-1 bg-white border border-[#E5DDD1] rounded">
                  <QRCodeSVG id="bc-export-qr-svg" value={shareInfo.url} size={58} />
                </div>
              ) : (
                <div className="w-14 h-14 flex items-center justify-center rounded border border-dashed border-[#CE938E] text-[8px] text-[#9E5650] px-1">
                  Lock link first
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-1">
            {Object.values(EXPORT_FORMATS).map((f) => (
              <button
                type="button"
                key={f.id}
                onClick={() => setFormat(f.id)}
                className={`px-2.5 py-1 rounded-full text-[10px] font-medium border ${format === f.id ? 'bg-[#5E715C] text-white border-[#5E715C]' : 'bg-white text-[#5E564E] border-[#E5DDD1]'}`}
              >
                {f.label}
              </button>
            ))}
          </div>
          {format !== 'meanings' && (
            <label className="flex items-center gap-1.5 text-[11px] text-[#5E564E]">
              <input type="checkbox" checked={transparent} onChange={(e) => setTransparent(e.target.checked)} className="accent-[#5E715C]" />
              Transparent PNG background
            </label>
          )}
        </div>

        {/* Right: Share & Export Actions */}
        <div className="lg:w-[52%] p-5 sm:p-6 overflow-y-auto bc-thin-scroll space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="bc-serif text-2xl font-semibold text-[#2E2A26]">Share & Export Gift</h3>
            <button type="button" onClick={onClose} className="p-1.5 rounded-full hover:bg-[#F4EFE6]"><X className="w-4 h-4" /></button>
          </div>

          {shareInfo.isTemporary && (
            <div className="p-3 rounded-2xl bg-[#FCF4E4] border border-[#E6D2A8] text-[11px] text-[#6B5022] flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <div className="flex-1">
                <p>This preview link uses a temporary sandbox address. Add your deployed URL in Hosting Settings for permanent cross-device links.</p>
                <button type="button" onClick={onOpenSettings} className="underline font-medium mt-1">Open Hosting Settings</button>
              </div>
            </div>
          )}

          {isLocked && (
            <div className="p-3 rounded-2xl bg-[#FBF2F2] border border-[#EBD0CD] space-y-2 text-xs">
              <p className="font-semibold text-[#7C4249] flex items-center gap-1.5"><Shield className="w-3.5 h-3.5" /> Passcode Lock Active</p>
              <div className="flex gap-2">
                <input
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Enter secret passcode"
                  className="flex-1 px-3 py-1.5 rounded-xl border border-[#E5DDD1] bg-white"
                />
                <button
                  type="button"
                  onClick={generateEncryptedLink}
                  disabled={busy === 'encrypt'}
                  className="px-3 py-1.5 rounded-xl bg-[#7C4249] text-white font-medium shrink-0"
                >
                  {busy === 'encrypt' ? 'Locking…' : 'Lock Link'}
                </button>
              </div>
              <p className="text-[10px] text-[#746C63]">
                {hasFreshEncrypted ? 'Encrypted link matches your latest edits.' : 'Copy, WhatsApp & QR stay blocked until you generate the encrypted link.'}
              </p>
            </div>
          )}

          <div className="space-y-1.5">
            <div className="flex justify-between text-[10px] text-[#746C63]">
              <span>Shareable Gift Link</span>
              <span>{kb} KB {shareInfo.bytes > 2200 ? '• Very long for QR' : '• Ready to share'}</span>
            </div>
            <div className="flex gap-1.5">
              <input
                readOnly
                value={canExposeShare ? shareInfo.url : 'Generate encrypted link above to reveal URL'}
                className="flex-1 px-3 py-2 rounded-xl border border-[#E5DDD1] bg-[#FAF7F2] text-[11px] truncate"
              />
              <button
                type="button"
                onClick={handleCopyLink}
                disabled={!canExposeShare}
                className="px-3.5 py-2 rounded-xl bg-[#5E715C] text-white text-xs font-medium disabled:opacity-40 shrink-0"
              >
                Copy
              </button>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {canExposeShare ? (
                <a href={waHref} target="_blank" rel="noreferrer" className="px-3 py-1.5 rounded-full border border-[#E5DDD1] bg-white text-[11px] font-medium flex items-center gap-1 hover:bg-[#FAF7F2]">
                  <MessageCircle className="w-3.5 h-3.5 text-[#5E715C]" /> WhatsApp
                </a>
              ) : (
                <span className="px-3 py-1.5 rounded-full border border-[#E5DDD1] text-[11px] opacity-40">WhatsApp</span>
              )}
              <button type="button" onClick={handleDownloadQrSvg} disabled={!canExposeShare} className="px-3 py-1.5 rounded-full border border-[#E5DDD1] bg-white text-[11px] font-medium disabled:opacity-40">
                Download QR (SVG)
              </button>
              <button type="button" onClick={handleExportBundle} disabled={busy === 'bundle'} className="px-3 py-1.5 rounded-full border border-[#E5DDD1] bg-white text-[11px] font-medium">
                {busy === 'bundle' ? 'Packing…' : 'Export .bloomcraft'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#E5DDD1]">
            <button type="button" onClick={handleDownloadPng} disabled={busy === 'png'} className="py-2.5 px-3 rounded-2xl bg-[#5E715C] text-white text-xs font-medium flex items-center justify-center gap-1.5 disabled:opacity-50">
              <Download className="w-3.5 h-3.5" /> {busy === 'png' ? 'Rendering…' : 'Download PNG'}
            </button>
            <button type="button" onClick={() => window.print()} className="py-2.5 px-3 rounded-2xl border border-[#E5DDD1] bg-white text-xs font-medium flex items-center justify-center gap-1.5 hover:bg-[#FAF7F2]">
              <Printer className="w-3.5 h-3.5" /> Print / PDF
            </button>
            <button type="button" onClick={handleDownloadVideo} disabled={busy === 'video'} className="col-span-2 py-2.5 px-3 rounded-2xl border border-[#E5DDD1] bg-[#FAF7F2] text-xs font-medium flex items-center justify-center gap-1.5 hover:bg-white disabled:opacity-50">
              <Film className="w-3.5 h-3.5 text-[#CE938E]" /> {busy === 'video' ? 'Recording 4s Keepsake Video…' : 'Download Animated Video (.webm)'}
            </button>
          </div>

          {bouquet.openOnDate && (
            <div className="p-3 rounded-2xl bg-[#FAF7F2] border border-[#E5DDD1] space-y-2 text-xs">
              <p className="font-medium flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-[#5E715C]" /> Open On: {bouquet.openOnDate} {bouquet.openOnTime}</p>
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => downloadCalendarReminderICS(bouquet, canExposeShare ? shareInfo.url : '')} className="px-3 py-1.5 rounded-full bg-white border border-[#E5DDD1] text-[11px] font-medium">
                  Save Calendar Reminder (.ics)
                </button>
                <button type="button" onClick={handleScheduleViaBackend} disabled={!settings?.backendUrl || busy === 'schedule'} className="px-3 py-1.5 rounded-full bg-white border border-[#E5DDD1] text-[11px] font-medium disabled:opacity-45">
                  Schedule Email Delivery
                </button>
              </div>
              <p className="text-[10px] text-[#746C63]">
                {scheduleStatus || (settings?.backendUrl ? 'Ready to schedule via your configured API.' : 'Automated email delivery requires a backend API in Hosting Settings; the in-gift countdown seal and .ics reminder work offline.')}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const CollectionModal = ({ open, onClose, items, onLoad, onDuplicate, onDelete, onImportFile }) => {
  const [filter, setFilter] = useState('all');
  const [pendingFile, setPendingFile] = useState(null);
  const [importPass, setImportPass] = useState('');
  const [importErr, setImportErr] = useState('');

  if (!open) return null;

  const shown = items.filter((it) => filter === 'all' || it.kind === filter);
  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setImportErr('');
    const res = await onImportFile(file, '');
    if (res?.needsPasscode) setPendingFile(file);
    else if (res?.error) setImportErr(res.error);
    else onClose();
  };
  const submitPass = async () => {
    if (!pendingFile) return;
    const res = await onImportFile(pendingFile, importPass);
    if (res?.error) setImportErr(res.error);
    else { setPendingFile(null); setImportPass(''); setImportErr(''); onClose(); }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div className="max-w-2xl w-full bg-[#FFFDF9] border border-[#E5DDD1] rounded-3xl p-6 shadow-2xl max-h-[85vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="bc-serif text-2xl font-semibold text-[#2E2A26]">My Bouquet Collection</h3>
          <div className="flex items-center gap-2">
            <label className="px-3 py-1.5 rounded-full border border-[#E5DDD1] bg-[#FAF7F2] text-xs font-medium cursor-pointer flex items-center gap-1 hover:bg-white">
              <Upload className="w-3.5 h-3.5" /> Import .bloomcraft
              <input type="file" accept=".bloomcraft,.json" className="hidden" onChange={handleFile} />
            </label>
            <button type="button" onClick={onClose} className="p-1.5 rounded-full hover:bg-[#F4EFE6]"><X className="w-4 h-4" /></button>
          </div>
        </div>

        {pendingFile && (
          <div className="mb-3 p-3 rounded-2xl bg-[#FBF2F2] border border-[#EBD0CD] space-y-2 text-xs">
            <p className="font-medium text-[#7C4249]">Enter passcode to open “{pendingFile.name}”</p>
            <div className="flex gap-2">
              <input type="password" value={importPass} onChange={(e) => setImportPass(e.target.value)} className="flex-1 px-3 py-1.5 rounded-xl border border-[#E5DDD1] bg-white" placeholder="Passcode" />
              <button type="button" onClick={submitPass} className="px-3.5 py-1.5 rounded-xl bg-[#5E715C] text-white font-medium">Unlock</button>
              <button type="button" onClick={() => { setPendingFile(null); setImportErr(''); }} className="px-2.5 py-1.5 rounded-xl border border-[#E5DDD1]">Cancel</button>
            </div>
          </div>
        )}
        {importErr && <p className="text-xs text-[#9E5650] mb-2">{importErr}</p>}

        <div className="flex gap-1.5 mb-4">
          {['all', 'draft', 'sent', 'received'].map((f) => (
            <button key={f} type="button" onClick={() => setFilter(f)} className={`px-3 py-1 rounded-full text-xs capitalize border ${filter === f ? 'bg-[#5E715C] text-white border-[#5E715C]' : 'border-[#E5DDD1] text-[#746C63]'}`}>
              {f === 'all' ? `All (${items.length})` : f}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto bc-thin-scroll grid sm:grid-cols-2 gap-3">
          {shown.length === 0 ? (
            <div className="sm:col-span-2 py-12 text-center text-xs text-[#746C63]">No saved bouquets yet. Click “Save” in the studio or receive a gift link.</div>
          ) : shown.map((entry) => (
            <div key={entry.id} className="p-3 rounded-2xl bg-[#FAF7F2] border border-[#E5DDD1] flex gap-3 items-center">
              <div className="w-16 h-18 shrink-0 bg-white rounded-xl border border-[#E5DDD1]/80 p-1">
                <ExportBouquetSVG bouquet={entry.data} width={54} height={60} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold truncate">{entry.data.title}</p>
                <p className="text-[10px] text-[#746C63] capitalize">{entry.kind} · {entry.data.items?.length || 0} stems</p>
                <div className="flex gap-1.5 mt-2">
                  <button type="button" onClick={() => { onLoad(entry.data); onClose(); }} className="px-2.5 py-1 rounded-full bg-[#5E715C] text-white text-[10px]">Open</button>
                  <button type="button" onClick={() => onDuplicate(entry)} className="px-2 py-1 rounded-full border border-[#E5DDD1] bg-white text-[10px]">Copy</button>
                  <button type="button" onClick={() => onDelete(entry.id)} className="p-1 text-[#9E5650]"><Trash2 className="w-3.5 h-3.5" /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const SmartGeneratorModal = ({ open, onClose, currentRecipient, onApply }) => {
  const [occasionId, setOccasionId] = useState('birthday');
  const [recipient, setRecipient] = useState(currentRecipient || '');
  const [mood, setMood] = useState('joyful');
  const [arrangeStyle, setArrangeStyle] = useState('round');
  const [colors, setColors] = useState([]);
  const [favFlowers, setFavFlowers] = useState([]);
  const [keepNote, setKeepNote] = useState(false);
  const [draft, setDraft] = useState(null);

  useEffect(() => {
    if (open) {
      const rec = currentRecipient || '';
      setRecipient(rec);
      setDraft(generateSmartBouquet({ occasionId, colors, recipient: rec, mood, favFlowers, arrangeStyle }));
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!open) return null;

  const regenerate = (overrides = {}) => {
    const next = { occasionId, colors, recipient, mood, favFlowers, arrangeStyle, ...overrides };
    setDraft(generateSmartBouquet(next));
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto" onClick={onClose}>
      <div className="max-w-3xl w-full bg-[#FFFDF9] border border-[#E5DDD1] rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
        <div className="md:w-[44%] bg-[#F4EFE6] p-5 flex flex-col items-center justify-center gap-3">
          {draft && (
            <div className="w-[240px] h-[266px]">
              <ExportBouquetSVG bouquet={draft} width={240} height={266} />
            </div>
          )}
          <button type="button" onClick={() => regenerate()} className="px-4 py-1.5 rounded-full bg-white border border-[#E5DDD1] text-xs font-medium flex items-center gap-1.5 shadow-sm hover:bg-[#FAF7F2]">
            <RefreshCw className="w-3.5 h-3.5 text-[#5E715C]" /> Regenerate Mix
          </button>
        </div>
        <div className="md:w-[56%] p-5 overflow-y-auto bc-thin-scroll space-y-3 text-xs">
          <div className="flex items-center justify-between">
            <h3 className="bc-serif text-2xl font-semibold">Smart Bouquet Builder</h3>
            <button type="button" onClick={onClose} className="p-1.5 rounded-full hover:bg-[#F4EFE6]"><X className="w-4 h-4" /></button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] text-[#746C63]">Occasion</label>
              <select value={occasionId} onChange={(e) => { setOccasionId(e.target.value); regenerate({ occasionId: e.target.value }); }} className="w-full mt-0.5 px-2.5 py-1.5 rounded-xl border border-[#E5DDD1] bg-white">
                {BOUQUET_TEMPLATES.map((t) => <option key={t.id} value={t.id}>{t.emoji} {t.name}</option>)}
              </select>
            </div>
            <div>
              <label className="text-[10px] text-[#746C63]">For Whom</label>
              <input value={recipient} onChange={(e) => setRecipient(e.target.value.slice(0, 40))} placeholder="Elena" className="w-full mt-0.5 px-2.5 py-1.5 rounded-xl border border-[#E5DDD1]" />
            </div>
            <div>
              <label className="text-[10px] text-[#746C63]">Mood</label>
              <select value={mood} onChange={(e) => { setMood(e.target.value); regenerate({ mood: e.target.value }); }} className="w-full mt-0.5 px-2.5 py-1.5 rounded-xl border border-[#E5DDD1] bg-white capitalize">
                {['romantic', 'joyful', 'peaceful', 'grateful', 'apologetic', 'warm'].map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
            <div>
              <label className="text-[10px] text-[#746C63]">Shape</label>
              <select value={arrangeStyle} onChange={(e) => { setArrangeStyle(e.target.value); regenerate({ arrangeStyle: e.target.value }); }} className="w-full mt-0.5 px-2.5 py-1.5 rounded-xl border border-[#E5DDD1] bg-white capitalize">
                {['round', 'cascading', 'wildflower', 'minimalist'].map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div>
            <p className="text-[10px] text-[#746C63] mb-1">Preferred Colors (optional)</p>
            <div className="flex flex-wrap gap-1.5">
              {Object.entries(COLOR_PRESETS).slice(0, 10).map(([k, v]) => {
                const on = colors.includes(k);
                return (
                  <button
                    key={k} type="button"
                    onClick={() => {
                      const next = on ? colors.filter((c) => c !== k) : [...colors.slice(-2), k];
                      setColors(next); regenerate({ colors: next });
                    }}
                    className={`flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] ${on ? 'border-[#5E715C] bg-[#F2F5F0]' : 'border-[#E5DDD1]'}`}
                  >
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: v.mid }} /> {v.name}
                  </button>
                );
              })}
            </div>
          </div>
          <div>
            <p className="text-[10px] text-[#746C63] mb-1">Include Favorite Flowers (up to 4)</p>
            <div className="flex flex-wrap gap-1 max-h-20 overflow-y-auto">
              {FLOWER_LIST.slice(0, 14).map((f) => {
                const on = favFlowers.includes(f.id);
                return (
                  <button
                    key={f.id} type="button"
                    onClick={() => {
                      const next = on ? favFlowers.filter((x) => x !== f.id) : [...favFlowers.slice(-3), f.id];
                      setFavFlowers(next); regenerate({ favFlowers: next });
                    }}
                    className={`px-2 py-0.5 rounded-full border text-[10px] ${on ? 'border-[#CE938E] bg-[#FCF2F1]' : 'border-[#E5DDD1]'}`}
                  >
                    {f.name}
                  </button>
                );
              })}
            </div>
          </div>
          <label className="flex items-center gap-2 text-[11px] text-[#5E564E]">
            <input type="checkbox" checked={keepNote} onChange={(e) => setKeepNote(e.target.checked)} className="accent-[#5E715C]" />
            Keep my existing handwritten note
          </label>
          <button
            type="button"
            onClick={() => { if (draft) { onApply({ ...draft, recipient: recipient || draft.recipient }, keepNote); onClose(); } }}
            className="w-full py-2.5 rounded-full bg-[#5E715C] text-white font-medium text-xs hover:bg-[#4C5D4B]"
          >
            Use This Bouquet
          </button>
        </div>
      </div>
    </div>
  );
};

const SettingsModal = ({ open, onClose, settings, onSave }) => {
  const [publicBaseUrl, setPublicBaseUrl] = useState(settings.publicBaseUrl || '');
  const [backendUrl, setBackendUrl] = useState(settings.backendUrl || '');
  const [backendAnonKey, setBackendAnonKey] = useState(settings.backendAnonKey || '');

  useEffect(() => {
    if (open) {
      setPublicBaseUrl(settings.publicBaseUrl || '');
      setBackendUrl(settings.backendUrl || '');
      setBackendAnonKey(settings.backendAnonKey || '');
    }
  }, [open, settings]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div className="max-w-md w-full bg-[#FFFDF9] border border-[#E5DDD1] rounded-3xl p-6 shadow-2xl space-y-4 text-xs" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between">
          <h3 className="bc-serif text-2xl font-semibold text-[#2E2A26]">Hosting & Private Backend</h3>
          <button type="button" onClick={onClose} className="p-1.5 rounded-full hover:bg-[#F4EFE6]"><X className="w-4 h-4" /></button>
        </div>
        <div>
          <label className="text-[11px] font-medium text-[#2E2A26]">Permanent Deployed App URL</label>
          <input value={publicBaseUrl} onChange={(e) => setPublicBaseUrl(e.target.value)} placeholder="https://yourname.github.io/bloomcraft/" className="w-full mt-1 px-3 py-2 rounded-xl border border-[#E5DDD1]" />
          <p className="text-[10px] text-[#746C63] mt-1">Used for permanent share links & QR codes when running locally or inside a preview sandbox.</p>
        </div>
        <div className="pt-3 border-t border-[#E5DDD1] space-y-2">
          <label className="text-[11px] font-medium text-[#2E2A26]">Optional Private Backend API URL</label>
          <input value={backendUrl} onChange={(e) => setBackendUrl(e.target.value)} placeholder="https://api.yourdomain.com" className="w-full px-3 py-2 rounded-xl border border-[#E5DDD1]" />
          <input type="password" value={backendAnonKey} onChange={(e) => setBackendAnonKey(e.target.value)} placeholder="Optional bearer / anon key" className="w-full px-3 py-2 rounded-xl border border-[#E5DDD1]" />
          <p className="text-[10px] text-[#746C63]">
            Without a server, photos and voice notes stay private on this device (or travel inside encrypted <code>.bloomcraft</code> files). With a backend implementing <code>POST /media</code> and <code>POST /schedule</code>, cross-device media and automated email delivery activate automatically.
          </p>
        </div>
        <div className="flex gap-2 pt-1">
          <button type="button" onClick={onClose} className="flex-1 py-2 rounded-full border border-[#E5DDD1]">Cancel</button>
          <button type="button" onClick={() => { onSave({ publicBaseUrl: publicBaseUrl.trim(), backendUrl: backendUrl.trim().replace(/\/+$/, ''), backendAnonKey: backendAnonKey.trim() }); onClose(); }} className="flex-1 py-2 rounded-full bg-[#5E715C] text-white font-medium">Save Settings</button>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 15. MAIN APPLICATION (Builder Studio + Split Mobile Sheet + HashRouter)
// ============================================================================
const CatalogItemCard = memo(({ item, onAdd, enableDrag }) => {
  const artwork = useMemo(() => item.render(`cat_${item.id}`, item.defaultColor), [item]);
  return (
    <button
      type="button"
      draggable={enableDrag}
      onDragStart={enableDrag ? (e) => e.dataTransfer.setData('text/plain', item.id) : undefined}
      onClick={() => onAdd(item.id)}
      title={`${item.name} — “${item.meaning}”`}
      className="bc-catalog-card bc-no-tap group p-1.5 sm:p-2 rounded-2xl bg-[#FAF7F2] border border-[#E5DDD1]/80 active:scale-95 active:border-[#5E715C] lg:hover:border-[#5E715C] lg:hover:bg-white transition-[border-color,background-color,transform] duration-150 flex flex-col items-center text-center"
    >
      <div className="w-14 h-16 sm:w-16 sm:h-20 flex items-center justify-center pointer-events-none">
        {artwork}
      </div>
      <span className="text-[10.5px] sm:text-[11px] font-medium text-[#2E2A26] leading-tight mt-0.5 line-clamp-1 w-full">
        {item.name}
      </span>
      <span className="text-[9px] sm:text-[9.5px] bc-serif italic text-[#5E715C] leading-tight line-clamp-1 w-full">
        {item.meaning}
      </span>
    </button>
  );
});

const CatalogGrid = memo(({ items, onAdd, isMobile }) => {
  if (!items.length) {
    return (
      <div className="bc-scroll-pane flex-1 flex items-center justify-center p-6 text-center text-xs text-[#746C63]">
        No matches — try another word or clear filters.
      </div>
    );
  }
  return (
    <div
      className={`bc-scroll-pane p-2 sm:p-2.5 grid ${isMobile ? 'grid-cols-3 gap-1.5 pb-6' : 'grid-cols-2 gap-2 pb-4'} flex-1 content-start`}
    >
      {items.map((item) => (
        <CatalogItemCard key={item.id} item={item} onAdd={onAdd} enableDrag={!isMobile} />
      ))}
    </div>
  );
});

export default function BloomCraftApp() {
  const [route, setRoute] = useState(() => decodeBouquetFromHash());
  const [settings, setSettings] = useState(() => loadSettings());
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia?.('(prefers-reduced-motion: reduce)').matches : false
  );
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 1024 : false
  );

  const [bouquet, setBouquetRaw] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      const v = validatePayload(saved);
      if (v) return v;
    } catch { /* ignore */ }
    return STARTER_BOUQUET;
  });
  const [past, setPast] = useState([]);
  const [future, setFuture] = useState([]);
  const [lastSaved, setLastSaved] = useState('');

  const [selectedId, setSelectedId] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [leftPanelOpen, setLeftPanelOpen] = useState(true);
  const [rightPanelOpen, setRightPanelOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('Flowers');
  const [catFilter, setCatFilter] = useState('All');
  const [moodFilter, setMoodFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [layersOpen, setLayersOpen] = useState(false);
  const [openAcc, setOpenAcc] = useState('wrap');

  // Mobile split-viewport sheet state: bouquet stays live above the panel!
  const [mobileTab, setMobileTab] = useState('blooms');
  const [sheetStop, setSheetStop] = useState('half'); // 'closed' | 'half' | 'tall'
  const [stageSize, setStageSize] = useState({ w: 360, h: 320 });

  const [livePreview, setLivePreview] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [collectionOpen, setCollectionOpen] = useState(false);
  const [smartOpen, setSmartOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [collection, setCollection] = useState(() => loadCollection());
  const [toast, setToast] = useState('');
  const [audioState, setAudioState] = useState(() => audioEngine.getState());

  const [photoDataUrl, setPhotoDataUrl] = useState(null);
  const [voiceDataUrl, setVoiceDataUrl] = useState(null);
  const [recording, setRecording] = useState(false);
  const recorderRef = useRef(null);
  const recordChunksRef = useRef([]);

  const tableRef = useRef(null);
  const stageViewportRef = useRef(null);
  const mobilePanelRef = useRef(null);
  const sheetDragRef = useRef(null);
  const sheetRafRef = useRef(0);
  const dragRef = useRef(null);
  const rafRef = useRef(0);
  const pointersRef = useRef(new Map());
  const pinchStartRef = useRef(null);
  const itemsRef = useRef(bouquet.items);
  itemsRef.current = bouquet.items;

  const mobileAutoFit = isMobile
    ? Math.max(0.45, Math.min(1.04, (stageSize.w - 16) / 360, (stageSize.h - 10) / 400))
    : 1;
  const effectiveZoom = mobileAutoFit * zoom;
  const effectiveZoomRef = useRef(effectiveZoom);
  effectiveZoomRef.current = effectiveZoom;

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast((cur) => (cur === msg ? '' : cur)), 2400);
  }, []);

  useEffect(() => {
    if (!document.getElementById('bloomcraft-styles')) {
      const style = document.createElement('style');
      style.id = 'bloomcraft-styles';
      style.textContent = BLOOMCRAFT_CSS;
      document.head.appendChild(style);
    }
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const onMq = (e) => setReducedMotion(e.matches);
    mq?.addEventListener?.('change', onMq);

    const mqMob = window.matchMedia?.('(max-width: 1023px)');
    const onMob = (e) => setIsMobile(e.matches);
    mqMob?.addEventListener?.('change', onMob);

    const onHash = () => setRoute(decodeBouquetFromHash());
    window.addEventListener('hashchange', onHash);
    const onVis = () => { if (document.hidden) audioEngine.pause(); };
    document.addEventListener('visibilitychange', onVis);
    const unsubAudio = audioEngine.subscribe(setAudioState);
    return () => {
      mq?.removeEventListener?.('change', onMq);
      mqMob?.removeEventListener?.('change', onMob);
      window.removeEventListener('hashchange', onHash);
      document.removeEventListener('visibilitychange', onVis);
      cancelAnimationFrame(rafRef.current);
      cancelAnimationFrame(sheetRafRef.current);
      unsubAudio();
      audioEngine.pause();
    };
  }, []);

  // Measure the open area left above the mobile sheet so the bouquet auto-fits cleanly
  useEffect(() => {
    const el = stageViewportRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    let roRaf = 0;
    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (!rect) return;
      cancelAnimationFrame(roRaf);
      roRaf = requestAnimationFrame(() => {
        const nw = Math.round(rect.width / 4) * 4;
        const nh = Math.round(rect.height / 4) * 4;
        setStageSize((prev) => (prev.w === nw && prev.h === nh ? prev : { w: nw, h: nh }));
      });
    });
    ro.observe(el);
    return () => { cancelAnimationFrame(roRaf); ro.disconnect(); };
  }, [route.mode, livePreview]);

  useEffect(() => {
    loadLocalMedia('draft_photo').then((d) => { if (d) setPhotoDataUrl(d); });
    loadLocalMedia('draft_voice').then((d) => { if (d) setVoiceDataUrl(d); });
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(bouquet));
        const d = new Date();
        setLastSaved(d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      } catch { /* ignore */ }
    }, 350);
    return () => clearTimeout(t);
  }, [bouquet]);

  const commit = useCallback((updater) => {
    setBouquetRaw((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      if (next === prev) return prev;
      setPast((p) => [...p.slice(-39), prev]);
      setFuture([]);
      return next;
    });
  }, []);

  const undo = useCallback(() => {
    if (!past.length) return;
    const prev = past[past.length - 1];
    setPast((p) => p.slice(0, -1));
    setFuture((f) => [bouquet, ...f.slice(0, 39)]);
    setBouquetRaw(prev);
  }, [past, bouquet]);

  const redo = useCallback(() => {
    if (!future.length) return;
    const next = future[0];
    setFuture((f) => f.slice(1));
    setPast((p) => [...p.slice(-39), bouquet]);
    setBouquetRaw(next);
  }, [future, bouquet]);

  // Stable callback reference so CatalogGrid never re-renders while moving stems
  const addStem = useCallback((type, dropX = null, dropY = null) => {
    const meta = BOTANICAL_REGISTRY[type];
    if (!meta) return;
    const curItems = itemsRef.current;
    const newId = `st_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`;
    const maxZ = curItems.reduce((m, it) => Math.max(m, it.z || 0), 0);
    const jitter = (curItems.length % 5 - 2) * 14;
    const newItem = {
      id: newId,
      type,
      x: dropX !== null ? Math.max(-180, Math.min(180, Math.round(dropX))) : jitter,
      y: dropY !== null ? Math.max(-135, Math.min(80, Math.round(dropY))) : -18 - (curItems.length % 4) * 10,
      s: meta.defaultScale || 1,
      r: Math.round(jitter * 0.45),
      len: 1,
      f: false,
      z: maxZ + 1,
      c: meta.defaultColor,
    };
    commit((b) => ({ ...b, items: [...b.items, newItem] }));
    setSelectedId(newId);
    showToast(`Added ${meta.name}`);
  }, [commit, showToast]);

  const updateItem = useCallback((id, patch, recordHistory = true) => {
    if (recordHistory) {
      commit((b) => ({ ...b, items: b.items.map((it) => (it.id === id ? { ...it, ...patch } : it)) }));
    } else {
      setBouquetRaw((b) => ({ ...b, items: b.items.map((it) => (it.id === id ? { ...it, ...patch } : it)) }));
    }
  }, [commit]);

  const deleteItem = useCallback((id) => {
    commit((b) => ({ ...b, items: b.items.filter((it) => it.id !== id) }));
    if (selectedId === id) setSelectedId(null);
  }, [commit, selectedId]);

  const duplicateItem = useCallback((id) => {
    const src = bouquet.items.find((it) => it.id === id);
    if (!src) return;
    const newId = `st_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`;
    const maxZ = bouquet.items.reduce((m, it) => Math.max(m, it.z || 0), 0);
    commit((b) => ({ ...b, items: [...b.items, { ...src, id: newId, x: src.x + 18, y: src.y + 8, z: maxZ + 1 }] }));
    setSelectedId(newId);
  }, [bouquet.items, commit]);

  const reorderItem = useCallback((id, dir) => {
    commit((b) => {
      const sorted = [...b.items].sort((a, c) => (a.z || 0) - (c.z || 0));
      const idx = sorted.findIndex((x) => x.id === id);
      const nextIdx = idx + dir;
      if (idx === -1 || nextIdx < 0 || nextIdx >= sorted.length) return b;
      const tmp = sorted[idx];
      sorted[idx] = sorted[nextIdx];
      sorted[nextIdx] = tmp;
      return { ...b, items: sorted.map((it, i) => ({ ...it, z: i + 1 })) };
    });
  }, [commit]);

  useEffect(() => {
    if (route.mode !== 'studio' || livePreview || exportOpen || collectionOpen || smartOpen || settingsOpen) return;
    const onKey = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) redo(); else undo();
        return;
      }
      if (!selectedId) return;
      const step = e.shiftKey ? 10 : 2;
      const sel = bouquet.items.find((i) => i.id === selectedId);
      if (!sel || sel.locked) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); updateItem(selectedId, { x: sel.x - step }); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); updateItem(selectedId, { x: sel.x + step }); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); updateItem(selectedId, { y: sel.y - step }); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); updateItem(selectedId, { y: sel.y + step }); }
      else if (e.key === '[') { e.preventDefault(); reorderItem(selectedId, -1); }
      else if (e.key === ']') { e.preventDefault(); reorderItem(selectedId, 1); }
      else if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); deleteItem(selectedId); }
      else if (e.key === 'Escape') setSelectedId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [route.mode, livePreview, exportOpen, collectionOpen, smartOpen, settingsOpen, selectedId, bouquet.items, undo, redo, updateItem, reorderItem, deleteItem]);

  const startStemDrag = (e, item) => {
    e.stopPropagation();
    setSelectedId(item.id);
    if (item.locked) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    dragRef.current = {
      id: item.id,
      startX: e.clientX,
      startY: e.clientY,
      origX: item.x,
      origY: item.y,
      scale: effectiveZoomRef.current || 1,
      snapshot: bouquet,
      moved: false,
    };
  };

  const handleStagePointerDown = (e) => {
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointersRef.current.size === 2 && selectedId) {
      const sel = bouquet.items.find((i) => i.id === selectedId);
      if (sel && !sel.locked) {
        const pts = Array.from(pointersRef.current.values());
        pinchStartRef.current = {
          dist: Math.max(1, Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y)),
          ang: (Math.atan2(pts[1].y - pts[0].y, pts[1].x - pts[0].x) * 180) / Math.PI,
          s: sel.s || 1,
          r: sel.r || 0,
        };
      }
    }
  };

  const handleStagePointerMove = (e) => {
    if (pointersRef.current.has(e.pointerId)) {
      pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }
    if (pointersRef.current.size === 2 && pinchStartRef.current && selectedId) {
      const pts = Array.from(pointersRef.current.values());
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      const ang = (Math.atan2(pts[1].y - pts[0].y, pts[1].x - pts[0].x) * 180) / Math.PI;
      const scale = Math.max(0.45, Math.min(2.1, pinchStartRef.current.s * (dist / pinchStartRef.current.dist)));
      const rot = pinchStartRef.current.r + (ang - pinchStartRef.current.ang);
      updateItem(selectedId, { s: Number(scale.toFixed(2)), r: Math.round(rot) }, false);
      return;
    }
    const d = dragRef.current;
    if (!d) return;
    const sc = d.scale || 1;
    const dx = (e.clientX - d.startX) / sc;
    const dy = (e.clientY - d.startY) / sc;
    if (Math.hypot(dx, dy) > 2) d.moved = true;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      updateItem(d.id, {
        x: Math.max(-200, Math.min(200, Math.round(d.origX + dx))),
        y: Math.max(-200, Math.min(140, Math.round(d.origY + dy))),
      }, false);
    });
  };

  const handleStagePointerEnd = (e) => {
    pointersRef.current.delete(e.pointerId);
    if (pointersRef.current.size < 2) pinchStartRef.current = null;
    const drag = dragRef.current;
    dragRef.current = null;
    if (drag?.moved) {
      const { snapshot } = drag;
      setPast((p) => [...p.slice(-39), snapshot]);
      setFuture([]);
    }
  };

  const handleDropOnStage = (e) => {
    e.preventDefault();
    const type = e.dataTransfer?.getData('text/plain');
    if (!type || !BOTANICAL_REGISTRY[type] || !tableRef.current) return;
    const rect = tableRef.current.getBoundingClientRect();
    const sc = effectiveZoomRef.current || 1;
    const isDecor = BOTANICAL_REGISTRY[type].tab === 'Decor';
    const x = (e.clientX - rect.left) / sc - 180;
    const y = (e.clientY - rect.top) / sc - (isDecor ? STEM_BASE_Y : STEM_BASE_Y - 116);
    addStem(type, x, y);
  };

  // Real 60fps direct-DOM swipe/flick gesture for the mobile bottom panel handle
  const handleSheetPointerDown = (e) => {
    if (!mobilePanelRef.current) return;
    const h = mobilePanelRef.current.getBoundingClientRect().height;
    sheetDragRef.current = {
      startY: e.clientY,
      startH: h,
      lastY: e.clientY,
      lastT: performance.now(),
      curH: h,
      vy: 0,
      moved: false,
    };
    mobilePanelRef.current.style.transition = 'none';
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handleSheetPointerMove = (e) => {
    const sd = sheetDragRef.current;
    if (!sd || !mobilePanelRef.current) return;
    const now = performance.now();
    const dy = sd.startY - e.clientY;
    if (Math.abs(dy) > 4) sd.moved = true;
    const maxH = Math.round((window.innerHeight || 720) * 0.64);
    const nextH = Math.max(28, Math.min(maxH, sd.startH + dy));
    sd.vy = (e.clientY - sd.lastY) / Math.max(8, now - sd.lastT);
    sd.lastY = e.clientY;
    sd.lastT = now;
    sd.curH = nextH;
    cancelAnimationFrame(sheetRafRef.current);
    sheetRafRef.current = requestAnimationFrame(() => {
      if (mobilePanelRef.current) mobilePanelRef.current.style.height = `${nextH}px`;
    });
  };

  const handleSheetPointerEnd = () => {
    const sd = sheetDragRef.current;
    if (!sd) return;
    sheetDragRef.current = null;
    cancelAnimationFrame(sheetRafRef.current);
    if (mobilePanelRef.current) {
      mobilePanelRef.current.style.transition = '';
      mobilePanelRef.current.style.height = '';
    }
    if (!sd.moved) {
      setSheetStop((s) => (s === 'closed' ? 'half' : s === 'half' ? 'tall' : 'closed'));
      return;
    }
    const vh = window.innerHeight || 720;
    let target = 'half';
    if (sd.vy > 0.45) target = sd.curH < vh * 0.46 ? 'closed' : 'half';
    else if (sd.vy < -0.45) target = sd.curH > vh * 0.28 ? 'tall' : 'half';
    else if (sd.curH < vh * 0.17) target = 'closed';
    else if (sd.curH > vh * 0.5) target = 'tall';
    setSheetStop(target);
  };

  const selectMobileTab = (nextTab) => {
    if (mobileTab === nextTab) {
      setSheetStop((s) => (s === 'closed' ? 'half' : 'closed'));
      return;
    }
    setMobileTab(nextTab);
    if (nextTab === 'blooms' && activeTab === 'Wraps') setActiveTab('Flowers');
    if (sheetStop === 'closed') setSheetStop('half');
  };

  const [unlockPass, setUnlockPass] = useState('');
  const [unlockError, setUnlockError] = useState('');

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await compressPhotoFile(file);
      setPhotoDataUrl(dataUrl);
      await saveLocalMedia('draft_photo', dataUrl);
      let ref = '';
      if (settings.backendUrl) {
        try {
          const res = await fetch(`${settings.backendUrl}/media`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              ...(settings.backendAnonKey ? { Authorization: `Bearer ${settings.backendAnonKey}` } : {}),
            },
            body: JSON.stringify({ kind: 'photo', dataUrl }),
          });
          if (res.ok) {
            const json = await res.json();
            if (json?.id) ref = String(json.id);
          }
        } catch { /* keep local copy */ }
      }
      setBouquetRaw((b) => ({ ...b, hasPhoto: true, photoRef: ref }));
      showToast(ref ? 'Photo attached & uploaded!' : 'Photo attached locally!');
    } catch {
      showToast('Could not read that image.');
    }
  };

  const toggleVoiceRecord = async () => {
    if (recording) {
      try { recorderRef.current?.stop(); } catch { /* ignore */ }
      setRecording(false);
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      showToast('Voice recording is not supported in this browser.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      recordChunksRef.current = [];
      rec.ondataavailable = (ev) => { if (ev.data.size) recordChunksRef.current.push(ev.data); };
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(recordChunksRef.current, { type: rec.mimeType || 'audio/webm' });
        const reader = new FileReader();
        reader.onload = async () => {
          const url = String(reader.result || '');
          setVoiceDataUrl(url);
          await saveLocalMedia('draft_voice', url);
          setBouquetRaw((b) => ({ ...b, hasVoice: true }));
          showToast('Voice note saved locally!');
        };
        reader.readAsDataURL(blob);
      };
      recorderRef.current = rec;
      rec.start();
      setRecording(true);
      showToast('Recording voice note… tap Stop when done.');
    } catch {
      showToast('Microphone permission denied.');
    }
  };

  const saveToCollection = useCallback((bq, kind = 'draft') => {
    const entry = {
      id: `col_${Date.now().toString(36)}`,
      kind,
      savedAt: Date.now(),
      data: stripDefaultsForShare(bq),
    };
    setCollection((prev) => {
      const next = [entry, ...prev].slice(0, 40);
      saveCollection(next);
      return next;
    });
    showToast(kind === 'received' ? 'Saved to your garden!' : 'Saved to My Collection!');
  }, [showToast]);

  const handleImportBundle = useCallback(async (file, pass = '') => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      let inner = parsed;
      if (parsed?.encrypted) {
        if (!pass) return { needsPasscode: true };
        try {
          inner = await decryptJsonPayload(parsed.bundle, pass);
        } catch {
          return { needsPasscode: true, error: 'Wrong passcode — please try again.' };
        }
      }
      const validated = validatePayload(inner?.bouquet || inner);
      if (!validated) return { error: 'This file is not a valid BloomCraft bouquet.' };
      if (inner?.photoDataUrl) {
        setPhotoDataUrl(inner.photoDataUrl);
        await saveLocalMedia('draft_photo', inner.photoDataUrl);
        validated.hasPhoto = true;
      }
      if (inner?.voiceDataUrl) {
        setVoiceDataUrl(inner.voiceDataUrl);
        await saveLocalMedia('draft_voice', inner.voiceDataUrl);
        validated.hasVoice = true;
      }
      commit(validated);
      showToast(`Opened “${validated.title}”!`);
      return { ok: true };
    } catch {
      return { error: 'Could not read that file.' };
    }
  }, [commit, showToast]);

  const handleUnlockGift = async (e) => {
    e.preventDefault();
    if (!unlockPass.trim() || !route.bundle) return;
    try {
      const raw = await decryptJsonPayload(route.bundle, unlockPass.trim());
      const validated = validatePayload(raw);
      if (!validated) { setUnlockError('Decrypted data was invalid.'); return; }
      setUnlockError('');
      setRoute({ mode: 'gift', bouquet: validated });
    } catch {
      setUnlockError('Wrong passcode. Please double-check and try again.');
    }
  };

  const handleSendBack = useCallback((sourceBouquet) => {
    audioEngine.pause();
    setLivePreview(false);
    commit(() => ({
      ...STARTER_BOUQUET,
      title: `For ${sourceBouquet?.sender || 'You'}`,
      sender: sourceBouquet?.recipient || '',
      recipient: sourceBouquet?.sender || '',
      note: '',
      items: BOUQUET_TEMPLATES[0].items,
    }));
    window.location.hash = '#/studio';
    showToast(`Started a bouquet back for ${sourceBouquet?.sender || 'your friend'}!`);
  }, [commit, showToast]);

  const catPills = useMemo(() => {
    const base = activeTab === 'Flowers' ? FLOWER_LIST : activeTab === 'Greenery' ? GREENERY_LIST : DECOR_LIST;
    return ['All', ...Array.from(new Set(base.map((b) => b.category)))];
  }, [activeTab]);

  const filteredCatalog = useMemo(() => {
    const base = activeTab === 'Flowers' ? FLOWER_LIST : activeTab === 'Greenery' ? GREENERY_LIST : DECOR_LIST;
    const q = searchQuery.trim().toLowerCase();
    const moodIds = activeTab === 'Flowers' && moodFilter !== 'all'
      ? (MOOD_FILTERS.find((m) => m.id === moodFilter)?.ids || [])
      : null;
    return base.filter((b) => {
      if (catFilter !== 'All' && b.category !== catFilter) return false;
      if (moodIds && !moodIds.includes(b.id)) return false;
      if (q && !(`${b.name} ${b.meaning} ${b.description} ${b.category}`).toLowerCase().includes(q)) return false;
      return true;
    });
  }, [activeTab, catFilter, moodFilter, searchQuery]);

  const sortedItems = useMemo(
    () => [...bouquet.items].sort((a, b) => (a.z || 0) - (b.z || 0)),
    [bouquet.items]
  );

  const selectedStem = useMemo(
    () => (selectedId ? bouquet.items.find((i) => i.id === selectedId) || null : null),
    [selectedId, bouquet.items]
  );
  const selectedMeta = selectedStem ? BOTANICAL_REGISTRY[selectedStem.type] : null;

  const usedMeanings = useMemo(() => {
    const map = new Map();
    bouquet.items.filter((i) => !i.hidden).forEach((it) => {
      const m = BOTANICAL_REGISTRY[it.type];
      if (m && !map.has(m.id)) map.set(m.id, m);
    });
    return Array.from(map.values());
  }, [bouquet.items]);

  const theme = VISUAL_THEMES[bouquet.theme] || VISUAL_THEMES['romantic-watercolor'];
  const backdrop = BACKDROPS[bouquet.backdrop] || BACKDROPS.linen;

  // Invalid / Corrupted Share Link Screen
  if (route.mode === 'invalid' && !livePreview) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] flex items-center justify-center p-6 text-center bc-sans">
        <div className="max-w-md w-full bg-[#FFFDF9] border border-[#E5DDD1] rounded-3xl p-8 shadow-sm">
          <Flower2 className="w-10 h-10 text-[#CE938E] mx-auto mb-3" />
          <h2 className="bc-serif text-3xl font-semibold text-[#2E2A26] mb-2">This bouquet link looks incomplete</h2>
          <p className="text-sm text-[#746C63] mb-6">It may have been cut short when copied. Ask the sender to resend it, or arrange your own bouquet.</p>
          <button
            type="button"
            onClick={() => { window.location.hash = '#/studio'; setRoute({ mode: 'studio' }); }}
            className="px-6 py-2.5 rounded-full bg-[#5E715C] text-white text-sm font-medium hover:bg-[#4C5D4B]"
          >
            Open BloomCraft Studio
          </button>
        </div>
      </div>
    );
  }

  // Passcode-Protected Gift Unlock Screen
  if (route.mode === 'locked' && !livePreview) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] flex items-center justify-center p-6 text-center bc-sans">
        <form onSubmit={handleUnlockGift} className="max-w-sm w-full bg-[#FFFDF9] border border-[#E5DDD1] rounded-3xl p-8 shadow-lg space-y-4">
          <KeyRound className="w-9 h-9 text-[#C4A265] mx-auto" />
          <h2 className="bc-serif text-3xl font-semibold text-[#2E2A26]">Private Bouquet</h2>
          <p className="text-xs text-[#746C63]">The sender protected this gift with a passcode. Enter it to unwrap your flowers.</p>
          <input
            type="password"
            value={unlockPass}
            onChange={(e) => setUnlockPass(e.target.value)}
            placeholder="Enter passcode"
            className="w-full px-4 py-2.5 rounded-full border border-[#E5DDD1] bg-[#FAF7F2] text-sm text-center focus:outline-none focus:border-[#5E715C]"
          />
          {unlockError && <p className="text-xs text-[#9E5650]">{unlockError}</p>}
          <button type="submit" className="w-full py-2.5 rounded-full bg-[#5E715C] text-white text-sm font-medium hover:bg-[#4C5D4B]">
            Unlock Gift
          </button>
          <button type="button" onClick={() => { window.location.hash = '#/studio'; setRoute({ mode: 'studio' }); }} className="text-xs underline text-[#746C63]">
            Go to Studio
          </button>
        </form>
      </div>
    );
  }

  // Live Preview or Recipient Gift Route
  if (livePreview || route.mode === 'gift') {
    const viewBouquet = livePreview ? bouquet : route.bouquet;
    return (
      <>
        <RecipientGiftView
          bouquet={viewBouquet}
          photoDataUrl={livePreview ? photoDataUrl : null}
          voiceDataUrl={livePreview ? voiceDataUrl : null}
          isPreview={livePreview}
          reducedMotion={reducedMotion}
          onBackToStudio={() => setLivePreview(false)}
          onSendBack={() => handleSendBack(viewBouquet)}
          onOpenExport={() => setExportOpen(true)}
          onSaveToGarden={(bq) => saveToCollection(bq, 'received')}
        />
        <ExportModal
          open={exportOpen}
          onClose={() => setExportOpen(false)}
          bouquet={viewBouquet}
          settings={settings}
          photoDataUrl={livePreview ? photoDataUrl : null}
          voiceDataUrl={livePreview ? voiceDataUrl : null}
          onOpenSettings={() => { setExportOpen(false); setLivePreview(false); setSettingsOpen(true); }}
          showToast={showToast}
        />
        {toast && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[120] px-4 py-1.5 rounded-full bg-[#2E2A26]/92 text-white text-xs shadow-lg pointer-events-none">
            {toast}
          </div>
        )}
      </>
    );
  }

  const renderWrapsContent = (compact = false) => (
    <div className={`${compact ? 'p-3 pb-6' : 'p-3'} bc-scroll-pane space-y-4 flex-1`}>
      <div className="flex rounded-full p-1 bg-[#F4EFE6] text-xs font-medium">
        <button type="button" onClick={() => commit((b) => ({ ...b, containerMode: 'wrap' }))} className={`flex-1 py-1.5 rounded-full transition ${bouquet.containerMode === 'wrap' ? 'bg-white text-[#2E2A26] shadow-sm' : 'text-[#746C63]'}`}>Wrapping Paper</button>
        <button type="button" onClick={() => commit((b) => ({ ...b, containerMode: 'vase' }))} className={`flex-1 py-1.5 rounded-full transition ${bouquet.containerMode === 'vase' ? 'bg-white text-[#2E2A26] shadow-sm' : 'text-[#746C63]'}`}>Vase</button>
      </div>
      {bouquet.containerMode === 'wrap' ? (
        <div className={`grid ${compact ? 'grid-cols-3' : 'grid-cols-2'} gap-2`}>
          {Object.values(WRAPS).map((w) => (
            <button type="button" key={w.id} onClick={() => commit((b) => ({ ...b, wrap: w.id }))} className={`p-2 rounded-2xl border text-left transition ${bouquet.wrap === w.id ? 'border-[#5E715C] bg-[#F2F5F0]' : 'border-[#E5DDD1] bg-white'}`}>
              <div className="h-8 rounded-lg mb-1 border" style={{ background: w.back, borderColor: w.stroke }} />
              <p className="text-[10.5px] font-medium truncate">{w.name}</p>
            </button>
          ))}
        </div>
      ) : (
        <div className={`grid ${compact ? 'grid-cols-3' : 'grid-cols-2'} gap-2`}>
          {Object.values(VASES).map((v) => (
            <button type="button" key={v.id} onClick={() => commit((b) => ({ ...b, vase: v.id }))} className={`p-2 rounded-2xl border text-left transition ${bouquet.vase === v.id ? 'border-[#5E715C] bg-[#F2F5F0]' : 'border-[#E5DDD1] bg-white'}`}>
              <div className="h-8 rounded-lg mb-1 border" style={{ background: v.body, borderColor: v.rim }} />
              <p className="text-[10.5px] font-medium truncate">{v.name}</p>
            </button>
          ))}
        </div>
      )}
      <div>
        <p className="text-[11px] font-semibold text-[#746C63] uppercase tracking-wider mb-2">Ribbons</p>
        <div className="grid grid-cols-2 gap-1.5">
          {Object.values(RIBBONS).map((r) => (
            <button type="button" key={r.id} onClick={() => commit((b) => ({ ...b, ribbon: r.id, showRibbon: true }))} className={`flex items-center gap-2 px-2.5 py-2 rounded-xl border text-[11px] ${bouquet.ribbon === r.id ? 'border-[#5E715C] bg-[#F2F5F0]' : 'border-[#E5DDD1] bg-white'}`}>
              <span className="w-3.5 h-3.5 rounded-full border shrink-0" style={{ background: r.main, borderColor: r.shade }} />
              <span className="truncate">{r.name}</span>
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="text-[11px] font-semibold text-[#746C63] uppercase tracking-wider mb-2">Companion Gift Beside Vase</p>
        <div className="grid grid-cols-2 gap-1.5">
          <button type="button" onClick={() => commit((b) => ({ ...b, companion: 'none' }))} className={`px-2 py-1.5 rounded-xl border text-[11px] ${bouquet.companion === 'none' ? 'border-[#5E715C] bg-[#F2F5F0]' : 'border-[#E5DDD1]'}`}>None</button>
          {COMPANION_GIFTS.map((g) => (
            <button type="button" key={g.id} onClick={() => commit((b) => ({ ...b, companion: g.id }))} className={`px-2 py-1.5 rounded-xl border text-[11px] truncate ${bouquet.companion === g.id ? 'border-[#5E715C] bg-[#F2F5F0]' : 'border-[#E5DDD1]'}`}>
              {g.emoji} {g.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const renderMoodAndWrapFields = () => (
    <div className="space-y-3 text-xs">
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="text-[10px] text-[#746C63]">Visual Theme</label>
          <select value={bouquet.theme} onChange={(e) => commit((b) => ({ ...b, theme: e.target.value }))} className="w-full mt-0.5 px-2 py-1.5 rounded-xl border border-[#E5DDD1] bg-white text-[11px]">
            {Object.values(VISUAL_THEMES).map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
          </select>
        </div>
        <div>
          <label className="text-[10px] text-[#746C63]">Table Backdrop</label>
          <select value={bouquet.backdrop} onChange={(e) => commit((b) => ({ ...b, backdrop: e.target.value }))} className="w-full mt-0.5 px-2 py-1.5 rounded-xl border border-[#E5DDD1] bg-white text-[11px]">
            {Object.values(BACKDROPS).map((bd) => <option key={bd.id} value={bd.id}>{bd.name}</option>)}
          </select>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="text-[10px] text-[#746C63]">Breeze Sway</label>
          <select value={bouquet.breeze} onChange={(e) => commit((b) => ({ ...b, breeze: e.target.value }))} className="w-full mt-0.5 px-2 py-1.5 rounded-xl border border-[#E5DDD1] bg-white text-[11px]">
            <option value="off">Off</option>
            <option value="soft">Soft Breeze</option>
            <option value="dreamy">Dreamy Sway</option>
          </select>
        </div>
        <div>
          <label className="text-[10px] text-[#746C63]">Atmosphere</label>
          <select value={bouquet.atmosphere} onChange={(e) => commit((b) => ({ ...b, atmosphere: e.target.value }))} className="w-full mt-0.5 px-2 py-1.5 rounded-xl border border-[#E5DDD1] bg-white text-[11px]">
            <option value="none">Still Air</option>
            <option value="petals">Falling Petals</option>
            <option value="gold-dust">Golden Dust</option>
            <option value="sparkles">Soft Sparkles</option>
            <option value="butterflies">Drifting Butterflies</option>
          </select>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="text-[10px] text-[#746C63]">Ribbon Text</label>
          <input value={bouquet.ribbonText} onChange={(e) => commit((b) => ({ ...b, ribbonText: e.target.value.slice(0, 18) }))} placeholder="Happy 30th!" className="w-full mt-0.5 px-2.5 py-1.5 rounded-xl border border-[#E5DDD1] text-[11px]" />
        </div>
        <div>
          <label className="text-[10px] text-[#746C63]">Gift Tag Text</label>
          <input value={bouquet.tagText} onChange={(e) => commit((b) => ({ ...b, tagText: e.target.value.slice(0, 18) }))} placeholder="For Elena" className="w-full mt-0.5 px-2.5 py-1.5 rounded-xl border border-[#E5DDD1] text-[11px]" />
        </div>
      </div>
      <label className="flex items-center gap-2 text-[11px] text-[#5E564E]">
        <input type="checkbox" checked={bouquet.showRibbon !== false} onChange={(e) => commit((b) => ({ ...b, showRibbon: e.target.checked }))} className="accent-[#5E715C]" />
        Show front ribbon bow
      </label>
    </div>
  );

  const renderTemplatesAndBirthFields = () => (
    <div className="space-y-3 text-xs">
      <div>
        <p className="text-[10px] uppercase tracking-wider text-[#746C63] mb-1.5">Occasion Templates</p>
        <div className="bc-scroll-x flex gap-1.5 pb-1">
          {BOUQUET_TEMPLATES.map((t) => (
            <button
              type="button"
              key={t.id}
              onClick={() => {
                commit((b) => ({ ...b, theme: t.theme, wrap: t.wrap, ribbon: t.ribbon, arrangeStyle: t.arrangeStyle, audio: t.audio, note: t.note, containerMode: 'wrap', items: t.items }));
                showToast(`Loaded ${t.name} bouquet`);
              }}
              className="px-2.5 py-1.5 rounded-full border border-[#E5DDD1] bg-[#FAF7F2] hover:border-[#5E715C] shrink-0 whitespace-nowrap"
            >
              {t.emoji} {t.name}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="text-[10px] uppercase tracking-wider text-[#746C63] mb-1">Birth Month Flower</p>
        <select
          defaultValue=""
          onChange={(e) => {
            const bm = BIRTH_MONTHS.find((m) => m.m === e.target.value);
            if (bm) { addStem(bm.flower); showToast(`${bm.full}: “${bm.meaning}”`); }
            e.target.value = '';
          }}
          className="w-full px-2.5 py-1.5 rounded-xl border border-[#E5DDD1] bg-white"
        >
          <option value="">Add a birth month bloom…</option>
          {BIRTH_MONTHS.map((bm) => <option key={bm.m} value={bm.m}>{bm.full} — {bm.meaning}</option>)}
        </select>
      </div>
    </div>
  );

  const renderCardMusicFields = () => (
    <div className="space-y-3 text-xs">
      <div
        className="p-3 rounded-xl border text-center min-h-[64px] flex flex-col justify-center"
        style={{
          backgroundColor: (PAPER_TEXTURES[bouquet.paperTexture] || PAPER_TEXTURES.cotton).bg,
          borderColor: (PAPER_TEXTURES[bouquet.paperTexture] || PAPER_TEXTURES.cotton).border,
        }}
      >
        <p
          className="text-base leading-snug line-clamp-3"
          style={{
            fontFamily: (FONTS[bouquet.font] || FONTS.dancing).css,
            fontStyle: FONTS[bouquet.font]?.italic ? 'italic' : 'normal',
            textAlign: bouquet.align,
            color: bouquet.inkColor,
          }}
        >
          {bouquet.note || 'Write your note below…'}
        </p>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <input value={bouquet.recipient} onChange={(e) => commit((b) => ({ ...b, recipient: e.target.value.slice(0, 50) }))} placeholder="To" className="px-2.5 py-1.5 rounded-xl border border-[#E5DDD1]" />
        <input value={bouquet.sender} onChange={(e) => commit((b) => ({ ...b, sender: e.target.value.slice(0, 50) }))} placeholder="From" className="px-2.5 py-1.5 rounded-xl border border-[#E5DDD1]" />
      </div>
      <textarea
        rows={3}
        value={bouquet.note}
        maxLength={500}
        onChange={(e) => setBouquetRaw((b) => ({ ...b, note: e.target.value }))}
        placeholder="Write something heartfelt…"
        className="w-full p-2.5 rounded-xl border border-[#E5DDD1] text-xs resize-none"
      />
      <div className="flex items-center justify-between gap-2 text-[10px] text-[#746C63]">
        <input value={bouquet.signature} onChange={(e) => setBouquetRaw((b) => ({ ...b, signature: e.target.value.slice(0, 48) }))} placeholder="Signature (optional)" className="flex-1 min-w-0 px-2 py-1 rounded-lg border border-[#E5DDD1] text-[11px]" />
        <span className="shrink-0">{bouquet.note.length}/500</span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <select value={bouquet.font} onChange={(e) => commit((b) => ({ ...b, font: e.target.value }))} className="px-2 py-1.5 rounded-xl border border-[#E5DDD1] bg-white text-[11px]">
          {Object.values(FONTS).map((f) => <option key={f.id} value={f.id}>{f.label}</option>)}
        </select>
        <select value={bouquet.paperTexture} onChange={(e) => commit((b) => ({ ...b, paperTexture: e.target.value }))} className="px-2 py-1.5 rounded-xl border border-[#E5DDD1] bg-white text-[11px]">
          {Object.values(PAPER_TEXTURES).map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
        </select>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex gap-1.5">
          {INK_COLORS.map((ic) => (
            <button type="button" key={ic.id} title={ic.label} onClick={() => commit((b) => ({ ...b, inkColor: ic.id }))} className={`w-5 h-5 rounded-full border ${bouquet.inkColor === ic.id ? 'border-[#2E2A26] scale-110' : 'border-transparent'}`} style={{ background: ic.id }} />
          ))}
        </div>
        <div className="flex gap-0.5 border border-[#E5DDD1] rounded-lg p-0.5">
          {['left', 'center', 'right'].map((al) => (
            <button type="button" key={al} onClick={() => commit((b) => ({ ...b, align: al }))} className={`px-2 py-0.5 rounded text-[10px] capitalize ${bouquet.align === al ? 'bg-[#5E715C] text-white' : ''}`}>{al[0]}</button>
          ))}
        </div>
      </div>
      <div className="flex gap-2">
        <label className="flex-1 py-2 rounded-xl border border-[#E5DDD1] bg-[#FAF7F2] text-center cursor-pointer flex items-center justify-center gap-1">
          <Image className="w-3.5 h-3.5 text-[#5E715C]" /> {photoDataUrl ? 'Replace Photo' : 'Attach Photo'}
          <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
        </label>
        <button type="button" onClick={toggleVoiceRecord} className={`flex-1 py-2 rounded-xl border text-center flex items-center justify-center gap-1 ${recording ? 'border-[#CE938E] bg-[#FCF2F1] text-[#9E5650]' : 'border-[#E5DDD1] bg-[#FAF7F2]'}`}>
          {recording ? <><Square className="w-3 h-3" /> Stop</> : <><Mic className="w-3.5 h-3.5 text-[#CE938E]" /> Record Voice</>}
        </button>
      </div>
      {photoDataUrl && (
        <div className="flex items-center gap-2 bg-[#FAF7F2] p-1.5 rounded-xl">
          <img src={photoDataUrl} alt="" className="w-9 h-9 object-cover rounded-lg" />
          <input value={bouquet.photoCaption} onChange={(e) => setBouquetRaw((b) => ({ ...b, photoCaption: e.target.value.slice(0, 28) }))} placeholder="Caption…" className="flex-1 min-w-0 text-[11px] bg-transparent border-b border-[#E5DDD1]" />
          <button type="button" onClick={() => { setPhotoDataUrl(null); deleteLocalMedia('draft_photo'); }} className="text-[#9E5650] p-1"><X className="w-3.5 h-3.5" /></button>
        </div>
      )}
      {voiceDataUrl && (
        <div className="flex items-center gap-2">
          <div className="flex-1 min-w-0"><VoicePlayerBar src={voiceDataUrl} /></div>
          <button type="button" onClick={() => { setVoiceDataUrl(null); deleteLocalMedia('draft_voice'); }} className="text-[#9E5650] p-1"><Trash2 className="w-3.5 h-3.5" /></button>
        </div>
      )}
      <p className="text-[10px] text-[#746C63]">Photos & voice stay on this device unless exported via a <code>.bloomcraft</code> file or your backend.</p>

      <div className="pt-2 border-t border-[#E5DDD1] space-y-2">
        <div className="flex items-center gap-2">
          <select
            value={bouquet.audio}
            onChange={(e) => {
              const tr = e.target.value;
              commit((b) => ({ ...b, audio: tr }));
              if (tr === 'none' && !bouquet.natureSounds?.length) audioEngine.pause();
            }}
            className="flex-1 px-2.5 py-1.5 rounded-xl border border-[#E5DDD1] bg-white text-[11px]"
          >
            {Object.values(AUDIO_TRACKS).map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
          </select>
          <button
            type="button"
            onClick={() => audioEngine.toggle(bouquet.audio, bouquet.customMelody, bouquet.natureSounds)}
            className="p-2 rounded-full bg-[#5E715C] text-white"
          >
            {audioState.playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
        </div>
        <div className="flex flex-wrap gap-1">
          {NATURE_SOUNDS.map((ns) => {
            const on = bouquet.natureSounds?.includes(ns.id);
            return (
              <button
                type="button"
                key={ns.id}
                onClick={() => {
                  const next = on ? bouquet.natureSounds.filter((x) => x !== ns.id) : [...(bouquet.natureSounds || []), ns.id];
                  commit((b) => ({ ...b, natureSounds: next }));
                  audioEngine.updateNature(next);
                }}
                className={`px-2 py-1 rounded-full text-[10px] border ${on ? 'border-[#5E715C] bg-[#F2F5F0]' : 'border-[#E5DDD1]'}`}
              >
                {ns.emoji} {ns.label.split(' ')[0]}
              </button>
            );
          })}
        </div>
        {bouquet.audio === 'custom' && (
          <div className="p-2 rounded-xl bg-[#FAF7F2] border border-[#E5DDD1] space-y-1.5">
            <div className="flex justify-between text-[10px]">
              <span className="font-medium">8-Note Music Box</span>
              <div className="flex gap-1">
                {MELODY_PRESETS.map((pr) => (
                  <button type="button" key={pr.id} onClick={() => commit((b) => ({ ...b, customMelody: pr.pattern }))} className="underline text-[#5E715C]">{pr.label}</button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-8 gap-1">
              {Array.from({ length: 8 }, (_, step) => (
                <div key={step} className="flex flex-col gap-0.5">
                  {MUSIC_BOX_NOTES.map((n) => {
                    const active = (bouquet.customMelody || '0245420-')[step] === n.idx;
                    return (
                      <button
                        type="button"
                        key={n.idx}
                        onClick={() => {
                          const chars = (bouquet.customMelody || '0245420-').split('');
                          chars[step] = active ? '-' : n.idx;
                          commit((b) => ({ ...b, customMelody: chars.join('') }));
                          if (!active) { audioEngine.ensureCtx(); audioEngine.playNote(n.freq, 0.8, 'sine', 0.14); }
                        }}
                        className={`h-4 rounded-sm ${active ? 'bg-[#CE938E]' : 'bg-white border border-[#E5DDD1]'}`}
                        title={`${n.label} beat ${step + 1}`}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderEnvelopeFields = () => (
    <div className="space-y-3 text-xs">
      <div className="flex justify-center py-1">
        <WaxSealSVG colorId={bouquet.sealColor} emblem={bouquet.sealEmblem} monogram={bouquet.sealMonogram || `${(bouquet.sender || 'B')[0]}${(bouquet.recipient || '')[0] || ''}`} size={58} />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <select value={bouquet.envelopeColor} onChange={(e) => commit((b) => ({ ...b, envelopeColor: e.target.value }))} className="px-2 py-1.5 rounded-xl border border-[#E5DDD1] bg-white text-[11px]">
          {Object.values(ENVELOPE_COLORS).map((ec) => <option key={ec.id} value={ec.id}>{ec.name}</option>)}
        </select>
        <select value={bouquet.sealColor} onChange={(e) => commit((b) => ({ ...b, sealColor: e.target.value }))} className="px-2 py-1.5 rounded-xl border border-[#E5DDD1] bg-white text-[11px]">
          {Object.values(SEAL_COLORS).map((sc) => <option key={sc.id} value={sc.id}>{sc.name}</option>)}
        </select>
      </div>
      <div className="flex flex-wrap gap-1">
        {SEAL_EMBLEMS.map((em) => (
          <button type="button" key={em.id} onClick={() => commit((b) => ({ ...b, sealEmblem: em.id }))} className={`px-2.5 py-1 rounded-full text-[10.5px] border ${bouquet.sealEmblem === em.id ? 'border-[#5E715C] bg-[#F2F5F0]' : 'border-[#E5DDD1]'}`}>{em.label}</button>
        ))}
      </div>
      {bouquet.sealEmblem === 'monogram' && (
        <input value={bouquet.sealMonogram} onChange={(e) => commit((b) => ({ ...b, sealMonogram: e.target.value.slice(0, 4) }))} placeholder="Initials e.g. CE" className="w-full px-2.5 py-1.5 rounded-xl border border-[#E5DDD1] text-[11px]" />
      )}
      <input value={bouquet.postmarkCity} onChange={(e) => commit((b) => ({ ...b, postmarkCity: e.target.value.slice(0, 24) }))} placeholder="Postmark city (optional)" className="w-full px-2.5 py-1.5 rounded-xl border border-[#E5DDD1] text-[11px]" />
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="text-[10px] text-[#746C63]">Open On Date</label>
          <input type="date" value={bouquet.openOnDate} onChange={(e) => commit((b) => ({ ...b, openOnDate: e.target.value }))} className="w-full mt-0.5 px-2 py-1 rounded-xl border border-[#E5DDD1] text-[11px]" />
        </div>
        <div>
          <label className="text-[10px] text-[#746C63]">Time</label>
          <input type="time" value={bouquet.openOnTime} onChange={(e) => commit((b) => ({ ...b, openOnTime: e.target.value }))} className="w-full mt-0.5 px-2 py-1 rounded-xl border border-[#E5DDD1] text-[11px]" />
        </div>
      </div>
      <label className="flex items-center gap-2 text-[11px] text-[#5E564E]">
        <input type="checkbox" checked={bouquet.requirePasscode} onChange={(e) => commit((b) => ({ ...b, requirePasscode: e.target.checked }))} className="accent-[#5E715C]" />
        Require passcode to open
      </label>
      <label className="flex items-center gap-2 text-[11px] text-[#5E564E]">
        <input type="checkbox" checked={bouquet.animateOnUnwrap} onChange={(e) => commit((b) => ({ ...b, animateOnUnwrap: e.target.checked }))} className="accent-[#5E715C]" />
        Animate opening reveal
      </label>
    </div>
  );

  const renderLayersList = () => (
    <div className="space-y-1">
      {[...sortedItems].reverse().map((it) => {
        const m = BOTANICAL_REGISTRY[it.type];
        if (!m) return null;
        return (
          <div
            key={it.id}
            onClick={() => setSelectedId(it.id)}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] cursor-pointer ${selectedId === it.id ? 'bg-[#F2F5F0] border border-[#5E715C]' : 'bg-[#FAF7F2]'}`}
          >
            <span className="flex-1 truncate font-medium">{m.name}</span>
            <button type="button" onClick={(e) => { e.stopPropagation(); reorderItem(it.id, 1); }} className="p-1.5 hover:text-[#5E715C]"><ChevronUp className="w-3.5 h-3.5" /></button>
            <button type="button" onClick={(e) => { e.stopPropagation(); reorderItem(it.id, -1); }} className="p-1.5 hover:text-[#5E715C]"><ChevronDown className="w-3.5 h-3.5" /></button>
            <button type="button" onClick={(e) => { e.stopPropagation(); updateItem(it.id, { hidden: !it.hidden }); }} className="p-1.5">{it.hidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}</button>
            <button type="button" onClick={(e) => { e.stopPropagation(); updateItem(it.id, { locked: !it.locked }); }} className="p-1.5">{it.locked ? <Lock className="w-3.5 h-3.5 text-[#CE938E]" /> : <Unlock className="w-3.5 h-3.5" />}</button>
            <button type="button" onClick={(e) => { e.stopPropagation(); deleteItem(it.id); }} className="p-1.5 hover:text-[#9E5650]"><Trash2 className="w-3.5 h-3.5" /></button>
          </div>
        );
      })}
    </div>
  );

  const renderBloomsBrowser = (mobileMode = false) => {
    const tabs = mobileMode ? ['Flowers', 'Greenery', 'Decor'] : ['Flowers', 'Greenery', 'Wraps', 'Decor'];
    return (
      <div className="flex flex-col h-full min-h-0">
        <div className={`grid ${mobileMode ? 'grid-cols-3' : 'grid-cols-4'} border-b border-[#E5DDD1] text-[11px] font-medium shrink-0`}>
          {tabs.map((t) => (
            <button
              type="button"
              key={t}
              onClick={() => { setActiveTab(t); setCatFilter('All'); }}
              className={`py-2 border-b-2 transition ${activeTab === t ? 'border-[#5E715C] text-[#5E715C]' : 'border-transparent text-[#746C63] hover:text-[#2E2A26]'}`}
            >
              {t}
            </button>
          ))}
        </div>

        {activeTab === 'Wraps' && !mobileMode ? (
          renderWrapsContent(false)
        ) : (
          <>
            <div className={`${mobileMode ? 'px-2 py-1.5 space-y-1.5' : 'p-2.5 space-y-2'} border-b border-[#E5DDD1]/60 shrink-0`}>
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#746C63] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={`Search ${activeTab.toLowerCase()} or meanings…`}
                  className="w-full pl-8 pr-7 py-1.5 rounded-full bg-[#FAF7F2] border border-[#E5DDD1] text-xs focus:outline-none focus:border-[#5E715C]"
                />
                {searchQuery && (
                  <button type="button" onClick={() => setSearchQuery('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#746C63]">
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
              <div className="bc-scroll-x flex gap-1 pb-0.5">
                {catPills.map((c) => (
                  <button type="button" key={c} onClick={() => setCatFilter(c)} className={`px-2.5 py-1 rounded-full text-[10px] shrink-0 whitespace-nowrap transition ${catFilter === c ? 'bg-[#5E715C] text-white' : 'bg-[#FAF7F2] text-[#746C63] border border-[#E5DDD1]'}`}>
                    {c}
                  </button>
                ))}
                {mobileMode && activeTab === 'Flowers' && MOOD_FILTERS.filter((m) => m.id !== 'all').map((m) => (
                  <button type="button" key={m.id} onClick={() => setMoodFilter(moodFilter === m.id ? 'all' : m.id)} className={`px-2.5 py-1 rounded-full text-[10px] shrink-0 whitespace-nowrap border ${moodFilter === m.id ? 'border-[#CE938E] bg-[#FCF2F1] text-[#8C4A47]' : 'border-[#E5DDD1] text-[#746C63]'}`}>
                    {m.label}
                  </button>
                ))}
              </div>
              {!mobileMode && activeTab === 'Flowers' && (
                <div className="bc-scroll-x flex gap-1 pb-0.5">
                  {MOOD_FILTERS.map((m) => (
                    <button type="button" key={m.id} onClick={() => setMoodFilter(m.id)} className={`px-2 py-0.5 rounded-full text-[10px] shrink-0 whitespace-nowrap border ${moodFilter === m.id ? 'border-[#CE938E] bg-[#FCF2F1] text-[#8C4A47]' : 'border-[#E5DDD1] text-[#746C63]'}`}>
                      {m.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <CatalogGrid items={filteredCatalog} onAdd={addStem} isMobile={mobileMode} />
          </>
        )}

        {!mobileMode && (
          <div className="border-t border-[#E5DDD1] shrink-0 bg-[#FFFDF9]">
            <button type="button" onClick={() => setLayersOpen(!layersOpen)} className="w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-medium text-[#2E2A26] hover:bg-[#FAF7F2]">
              <span className="flex items-center gap-1.5"><Layers className="w-3.5 h-3.5 text-[#5E715C]" /> Arranged Layers ({bouquet.items.length})</span>
              {layersOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
            </button>
            {layersOpen && (
              <div className="max-h-40 bc-scroll-pane px-2 pb-2">{renderLayersList()}</div>
            )}
          </div>
        )}
      </div>
    );
  };

  const renderMobilePanelBody = () => {
    if (mobileTab === 'blooms') return renderBloomsBrowser(true);
    if (mobileTab === 'style') {
      return (
        <div className="flex flex-col h-full min-h-0">
          <div className="bc-scroll-pane flex-1">
            {renderWrapsContent(true)}
            <div className="px-3 pb-6 pt-2 border-t border-[#E5DDD1]">
              <p className="text-[11px] font-semibold text-[#746C63] uppercase tracking-wider mb-2.5">Mood, Backdrop & Motion</p>
              {renderMoodAndWrapFields()}
            </div>
          </div>
        </div>
      );
    }
    if (mobileTab === 'card') {
      return <div className="bc-scroll-pane flex-1 p-3 pb-8">{renderCardMusicFields()}</div>;
    }
    if (mobileTab === 'gift') {
      return (
        <div className="bc-scroll-pane flex-1 p-3 pb-8 space-y-5">
          {renderTemplatesAndBirthFields()}
          <div className="pt-3 border-t border-[#E5DDD1]">
            <p className="text-[11px] font-semibold text-[#746C63] uppercase tracking-wider mb-2">Envelope & Wax Seal</p>
            {renderEnvelopeFields()}
          </div>
          <div className="pt-3 border-t border-[#E5DDD1] space-y-2">
            <p className="text-[11px] font-semibold text-[#746C63] uppercase tracking-wider">Bouquet Meanings ({usedMeanings.length})</p>
            {usedMeanings.map((m) => (
              <div key={m.id} className="p-2 rounded-xl bg-[#FAF7F2] border border-[#E5DDD1] flex justify-between gap-2">
                <span className="text-[11px] font-semibold text-[#2E2A26]">{m.name}</span>
                <span className="bc-serif italic text-xs text-[#5E715C]">“{m.meaning}”</span>
              </div>
            ))}
          </div>
        </div>
      );
    }
    return (
      <div className="bc-scroll-pane flex-1 p-3 pb-8 space-y-4">
        <div className="grid grid-cols-2 gap-2 text-xs">
          <button type="button" onClick={() => setSmartOpen(true)} className="py-2.5 px-3 rounded-2xl bg-[#5E715C] text-white font-medium flex items-center justify-center gap-1.5">
            <Wand2 className="w-3.5 h-3.5" /> Smart Build
          </button>
          <button type="button" onClick={() => {
            const gen = generateSmartBouquet({ occasionId: 'justbecause', colors: [], recipient: bouquet.recipient, mood: 'joyful', favFlowers: [], arrangeStyle: bouquet.arrangeStyle });
            commit((b) => ({ ...b, items: gen.items, wrap: gen.wrap, ribbon: gen.ribbon }));
            showToast('Surprised you with a fresh mix!');
          }} className="py-2.5 px-3 rounded-2xl bg-[#FAF7F2] border border-[#E5DDD1] font-medium flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#C4A265]" /> Surprise Me
          </button>
          <button type="button" onClick={() => { commit((b) => ({ ...b, items: autoArrangeItems(b.items, b.arrangeStyle) })); showToast('Balanced your bouquet!'); }} className="py-2 px-3 rounded-2xl bg-[#FAF7F2] border border-[#E5DDD1] font-medium">
            Auto-Arrange
          </button>
          <select
            value={bouquet.arrangeStyle}
            onChange={(e) => {
              const st = e.target.value;
              commit((b) => ({ ...b, arrangeStyle: st, items: autoArrangeItems(b.items, st) }));
            }}
            className="py-2 px-3 rounded-2xl bg-white border border-[#E5DDD1] text-xs font-medium"
          >
            <option value="round">Round</option>
            <option value="cascading">Cascading</option>
            <option value="wildflower">Wildflower</option>
            <option value="minimalist">Minimalist</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <button type="button" onClick={() => setCollectionOpen(true)} className="py-2 rounded-2xl border border-[#E5DDD1] bg-white flex items-center justify-center gap-1.5"><FolderHeart className="w-3.5 h-3.5 text-[#5E715C]" /> My Collection</button>
          <button type="button" onClick={() => saveToCollection(bouquet, 'draft')} className="py-2 rounded-2xl border border-[#E5DDD1] bg-white flex items-center justify-center gap-1.5"><Bookmark className="w-3.5 h-3.5 text-[#5E715C]" /> Save Draft</button>
          <button type="button" onClick={() => setSettingsOpen(true)} className="py-2 rounded-2xl border border-[#E5DDD1] bg-white flex items-center justify-center gap-1.5"><Settings className="w-3.5 h-3.5 text-[#746C63]" /> Hosting</button>
          <button type="button" onClick={() => setConfirmReset(true)} className="py-2 rounded-2xl border border-[#EBD0CD] bg-[#FCF2F1] text-[#9E5650] flex items-center justify-center gap-1.5"><RotateCcw className="w-3.5 h-3.5" /> Start Fresh</button>
        </div>

        <div className="pt-2 border-t border-[#E5DDD1]">
          <p className="text-[11px] font-semibold text-[#746C63] uppercase tracking-wider mb-2">Arranged Layers ({bouquet.items.length})</p>
          {renderLayersList()}
        </div>
      </div>
    );
  };

  return (
    <div className="h-screen h-[100dvh] w-screen overflow-hidden overscroll-none flex flex-col bc-sans" style={{ background: theme.bg, color: '#2E2A26' }}>
      <header className="h-12 lg:h-14 shrink-0 bg-[#FFFDF9] border-b border-[#E5DDD1] px-2.5 sm:px-4 flex items-center justify-between gap-1.5 z-30">
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1">
          <Flower2 className="w-5 h-5 text-[#CE938E] shrink-0" />
          <span className="bc-serif text-xl font-semibold hidden sm:inline shrink-0">BloomCraft</span>
          <input
            value={bouquet.title}
            onChange={(e) => setBouquetRaw((b) => ({ ...b, title: e.target.value.slice(0, 60) }))}
            aria-label="Bouquet title"
            className="text-[13px] sm:text-sm font-medium bg-transparent border-b border-transparent focus:border-[#5E715C] focus:outline-none px-1 py-0.5 truncate min-w-0 w-full max-w-[160px] sm:max-w-[200px]"
          />
          {lastSaved && <span className="hidden md:inline text-[10px] text-[#746C63] shrink-0">Saved · {lastSaved}</span>}
        </div>

        <div className="flex items-center gap-0.5 sm:gap-1.5 shrink-0">
          <button type="button" onClick={undo} disabled={!past.length} title="Undo" className="w-9 h-9 lg:w-8 lg:h-8 flex items-center justify-center rounded-full hover:bg-[#F4EFE6] disabled:opacity-30 bc-no-tap"><Undo2 className="w-4 h-4" /></button>
          <button type="button" onClick={redo} disabled={!future.length} title="Redo" className="w-9 h-9 lg:w-8 lg:h-8 flex items-center justify-center rounded-full hover:bg-[#F4EFE6] disabled:opacity-30 bc-no-tap"><Redo2 className="w-4 h-4" /></button>
          <div className="hidden lg:flex items-center gap-0.5 border border-[#E5DDD1] rounded-full px-1 py-0.5 ml-1">
            <button type="button" onClick={() => setZoom((z) => Math.max(0.6, Number((z - 0.1).toFixed(1))))} className="p-1 hover:text-[#5E715C]"><ZoomOut className="w-3.5 h-3.5" /></button>
            <span className="text-[11px] w-9 text-center">{Math.round(zoom * 100)}%</span>
            <button type="button" onClick={() => setZoom((z) => Math.min(1.5, Number((z + 0.1).toFixed(1))))} className="p-1 hover:text-[#5E715C]"><ZoomIn className="w-3.5 h-3.5" /></button>
          </div>
          <button type="button" onClick={() => setCollectionOpen(true)} title="My Collection" className="hidden lg:flex p-1.5 rounded-full hover:bg-[#F4EFE6]"><FolderHeart className="w-4 h-4 text-[#5E715C]" /></button>
          <button type="button" onClick={() => saveToCollection(bouquet, 'draft')} title="Save bouquet" className="hidden lg:flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs border border-[#E5DDD1] hover:bg-[#F4EFE6]">
            <Bookmark className="w-3.5 h-3.5" /> Save
          </button>
          <button type="button" onClick={() => setSettingsOpen(true)} title="Settings" className="hidden lg:flex p-1.5 rounded-full hover:bg-[#F4EFE6]"><Settings className="w-4 h-4 text-[#746C63]" /></button>
          <button type="button" onClick={() => { setSelectedId(null); setLivePreview(true); }} aria-label="Preview" className="w-9 h-9 sm:w-auto sm:px-3 sm:py-1.5 flex items-center justify-center gap-1 rounded-full text-xs font-medium border border-[#E5DDD1] bg-white hover:bg-[#FAF7F2] bc-no-tap">
            <Eye className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[#5E715C]" /> <span className="hidden sm:inline">Preview</span>
          </button>
          <button type="button" onClick={() => setExportOpen(true)} className="h-9 sm:h-auto px-3 sm:px-3.5 sm:py-1.5 flex items-center gap-1 rounded-full text-xs font-medium bg-[#5E715C] text-white hover:bg-[#4C5D4B] shadow-sm bc-no-tap">
            <Share2 className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Share & Export</span><span className="sm:hidden">Share</span>
          </button>
        </div>
      </header>

      <div className="flex-1 flex flex-col lg:flex-row min-h-0 relative overflow-hidden">
        {leftPanelOpen && (
          <aside className="hidden lg:flex w-72 xl:w-80 shrink-0 bg-[#FFFDF9] border-r border-[#E5DDD1] flex-col">
            {renderBloomsBrowser(false)}
          </aside>
        )}

        <main
          className="flex-1 min-h-0 relative overflow-hidden flex flex-col bc-canvas-dots"
          style={{ background: backdrop.css }}
        >
          {/* Quiet atmosphere overlay — lighter & paused while actively browsing mobile tray */}
          <AtmosphereOverlay
            mode={bouquet.atmosphere}
            dark={backdrop.dark}
            reducedMotion={reducedMotion}
            compact={isMobile}
            paused={isMobile && sheetStop === 'tall'}
          />

          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); setLeftPanelOpen(!leftPanelOpen); }}
            className="hidden lg:flex absolute left-3 top-3 z-20 p-1.5 rounded-full bg-[#FFFDF9]/90 border border-[#E5DDD1] shadow-sm hover:bg-white"
            title="Toggle Flowers tray"
          >
            {leftPanelOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); setRightPanelOpen(!rightPanelOpen); }}
            className="hidden lg:flex absolute right-3 top-3 z-20 p-1.5 rounded-full bg-[#FFFDF9]/90 border border-[#E5DDD1] shadow-sm hover:bg-white"
            title="Toggle Card & Settings panel"
          >
            {rightPanelOpen ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>

          {/* Compact mobile quick-actions pinned neatly to top corners (never blocks flowers) */}
          <div className="lg:hidden absolute top-2 left-2.5 right-2.5 z-20 flex items-center justify-between pointer-events-none">
            <div className="flex items-center gap-1 pointer-events-auto">
              {zoom !== 1 && (
                <button type="button" onClick={() => setZoom(1)} className="px-2 py-1 rounded-full bg-[#FFFDF9]/90 border border-[#E5DDD1] text-[10px] font-medium shadow-sm">
                  {Math.round(zoom * 100)}% ↺
                </button>
              )}
            </div>
            <div className="flex items-center gap-1.5 pointer-events-auto">
              <button
                type="button"
                onClick={() => setSmartOpen(true)}
                className="px-2.5 py-1 rounded-full bg-[#FFFDF9]/92 border border-[#E5DDD1] text-[11px] font-medium text-[#5E715C] shadow-sm flex items-center gap-1"
              >
                <Wand2 className="w-3 h-3" /> Smart
              </button>
              <button
                type="button"
                onClick={() => { commit((b) => ({ ...b, items: autoArrangeItems(b.items, b.arrangeStyle) })); showToast('Balanced!'); }}
                className="px-2.5 py-1 rounded-full bg-[#FFFDF9]/92 border border-[#E5DDD1] text-[11px] font-medium text-[#2E2A26] shadow-sm"
              >
                Auto
              </button>
            </div>
          </div>

          {/* Dedicated touch viewport measured by ResizeObserver so the bouquet auto-fits cleanly above the tray */}
          <div
            ref={stageViewportRef}
            className="flex-1 min-h-0 w-full relative overflow-hidden flex items-center justify-center"
            style={{ touchAction: 'none' }}
            onClick={() => setSelectedId(null)}
            onPointerDown={handleStagePointerDown}
            onPointerMove={handleStagePointerMove}
            onPointerUp={handleStagePointerEnd}
            onPointerCancel={handleStagePointerEnd}
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDropOnStage}
          >
            <div
              className="relative z-10 flex items-end justify-center gap-4"
              style={{
                width: `${360 * effectiveZoom}px`,
                height: `${400 * effectiveZoom}px`,
              }}
            >
              <div
                ref={tableRef}
                className="relative w-[360px] h-[400px] shrink-0"
                style={{
                  transform: `scale(${effectiveZoom})`,
                  transformOrigin: 'top left',
                }}
              >
                {bouquet.containerMode === 'vase'
                  ? <div className="absolute inset-0 z-0"><VaseBackSVG vaseId={bouquet.vase} /></div>
                  : <div className="absolute inset-0 z-0"><BackWrapSVG wrapId={bouquet.wrap} /></div>}

                <div className="absolute inset-0 z-[2] pointer-events-none">
                  <ConvergingStemsSVG items={bouquet.items} containerMode={bouquet.containerMode} />
                </div>

                {sortedItems.map((it) => {
                  const meta = BOTANICAL_REGISTRY[it.type];
                  if (!meta) return null;
                  return (
                    <BotanicalStemLayer
                      key={it.id}
                      item={it}
                      meta={meta}
                      isSelected={selectedId === it.id}
                      breeze={bouquet.breeze}
                      tagText={bouquet.tagText}
                      bloomDelay={null}
                      onPointerDown={(e) => startStemDrag(e, it)}
                      onClick={(e) => { e.stopPropagation(); setSelectedId(it.id); }}
                    />
                  );
                })}

                {bouquet.containerMode === 'vase'
                  ? <div className="absolute inset-0 z-[105] pointer-events-none"><VaseFrontSVG vaseId={bouquet.vase} /></div>
                  : <div className="absolute inset-0 z-[105] pointer-events-none"><FrontWrapSVG wrapId={bouquet.wrap} /></div>}

                {bouquet.containerMode !== 'vase' && bouquet.showRibbon !== false && (
                  <div className="absolute inset-0 z-[110] pointer-events-none">
                    <RibbonBowSVG ribbonId={bouquet.ribbon} ribbonText={bouquet.ribbonText} />
                  </div>
                )}
              </div>

              {bouquet.companion && bouquet.companion !== 'none' && !isMobile && (
                <div className="hidden sm:block mb-6">
                  <CompanionGiftBadge id={bouquet.companion} caption={bouquet.photoCaption} />
                </div>
              )}
            </div>
          </div>

          {/* Mobile selected-stem bar sits cleanly BELOW the bouquet (zero overlap!) */}
          {isMobile && selectedStem && selectedMeta && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="bc-scroll-x shrink-0 w-full bg-[#FFFDF9] border-t border-[#E5DDD1] px-2.5 py-1.5 flex items-center gap-2.5 z-20"
            >
              <button type="button" onClick={() => setSelectedId(null)} className="p-1 rounded-full bg-[#FAF7F2] shrink-0"><X className="w-3.5 h-3.5" /></button>
              <span className="text-[11px] font-semibold text-[#2E2A26] whitespace-nowrap shrink-0">{selectedMeta.name}</span>
              <label className="flex items-center gap-1 text-[10px] text-[#746C63] shrink-0">
                Size
                <input type="range" min="0.5" max="1.7" step="0.05" value={selectedStem.s || 1} onChange={(e) => updateItem(selectedStem.id, { s: Number(e.target.value) })} className="w-16 accent-[#5E715C]" />
              </label>
              <label className="flex items-center gap-1 text-[10px] text-[#746C63] shrink-0">
                Angle
                <input type="range" min="-180" max="180" step="2" value={selectedStem.r || 0} onChange={(e) => updateItem(selectedStem.id, { r: Number(e.target.value) })} className="w-16 accent-[#5E715C]" />
              </label>
              {selectedMeta.tab !== 'Decor' && (
                <label className="flex items-center gap-1 text-[10px] text-[#746C63] shrink-0">
                  Stem
                  <input type="range" min="0.7" max="1.35" step="0.05" value={selectedStem.len || 1} onChange={(e) => updateItem(selectedStem.id, { len: Number(e.target.value) })} className="w-14 accent-[#5E715C]" />
                </label>
              )}
              {selectedMeta.tab === 'Flowers' && (
                <div className="flex items-center gap-1 shrink-0">
                  {Object.entries(COLOR_PRESETS).slice(0, 8).map(([ck, cv]) => (
                    <button key={ck} type="button" onClick={() => updateItem(selectedStem.id, { c: ck })} className={`w-5 h-5 rounded-full border shrink-0 ${selectedStem.c === ck ? 'border-[#2E2A26] scale-110' : 'border-white'}`} style={{ background: cv.mid }} />
                  ))}
                </div>
              )}
              <button type="button" onClick={() => reorderItem(selectedStem.id, 1)} className="p-1.5 rounded-full bg-[#FAF7F2] shrink-0" title="Forward"><ChevronUp className="w-3.5 h-3.5" /></button>
              <button type="button" onClick={() => reorderItem(selectedStem.id, -1)} className="p-1.5 rounded-full bg-[#FAF7F2] shrink-0" title="Backward"><ChevronDown className="w-3.5 h-3.5" /></button>
              <button type="button" onClick={() => updateItem(selectedStem.id, { f: !selectedStem.f })} className="p-1.5 rounded-full bg-[#FAF7F2] shrink-0" title="Flip"><FlipHorizontal className="w-3.5 h-3.5" /></button>
              <button type="button" onClick={() => duplicateItem(selectedStem.id)} className="p-1.5 rounded-full bg-[#FAF7F2] shrink-0" title="Duplicate"><Copy className="w-3.5 h-3.5" /></button>
              <button type="button" onClick={() => deleteItem(selectedStem.id)} className="p-1.5 rounded-full bg-[#FCF2F1] text-[#9E5650] shrink-0" title="Remove"><Trash2 className="w-3.5 h-3.5" /></button>
            </div>
          )}

          {/* Desktop floating selected-stem popover */}
          {!isMobile && selectedStem && selectedMeta && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="hidden lg:flex absolute top-3 left-1/2 -translate-x-1/2 z-30 bg-[#FFFDF9]/95 backdrop-blur-sm border border-[#E5DDD1] rounded-2xl shadow-xl px-3 py-2 flex-wrap items-center justify-center gap-2 max-w-[92vw]"
            >
              <span className="text-xs font-semibold text-[#2E2A26] pr-1">{selectedMeta.name}</span>
              <div className="flex items-center gap-1 text-[10px] text-[#746C63]">
                <span>Size</span>
                <input type="range" min="0.5" max="1.7" step="0.05" value={selectedStem.s || 1} onChange={(e) => updateItem(selectedStem.id, { s: Number(e.target.value) })} className="w-16 accent-[#5E715C]" />
              </div>
              <div className="flex items-center gap-1 text-[10px] text-[#746C63]">
                <span>Angle</span>
                <input type="range" min="-180" max="180" step="2" value={selectedStem.r || 0} onChange={(e) => updateItem(selectedStem.id, { r: Number(e.target.value) })} className="w-16 accent-[#5E715C]" />
              </div>
              {selectedMeta.tab !== 'Decor' && (
                <div className="flex items-center gap-1 text-[10px] text-[#746C63]">
                  <span>Stem</span>
                  <input type="range" min="0.7" max="1.35" step="0.05" value={selectedStem.len || 1} onChange={(e) => updateItem(selectedStem.id, { len: Number(e.target.value) })} className="w-12 accent-[#5E715C]" />
                </div>
              )}
              {selectedMeta.tab === 'Flowers' && (
                <div className="flex items-center gap-1">
                  {Object.entries(COLOR_PRESETS).slice(0, 8).map(([ck, cv]) => (
                    <button type="button" key={ck} title={cv.name} onClick={() => updateItem(selectedStem.id, { c: ck })} className={`w-4 h-4 rounded-full border ${selectedStem.c === ck ? 'border-[#2E2A26] scale-110' : 'border-white'}`} style={{ background: cv.mid }} />
                  ))}
                </div>
              )}
              <button type="button" onClick={() => reorderItem(selectedStem.id, 1)} title="Bring Forward" className="p-1 rounded hover:bg-[#F4EFE6]"><ChevronUp className="w-3.5 h-3.5" /></button>
              <button type="button" onClick={() => reorderItem(selectedStem.id, -1)} title="Send Backward" className="p-1 rounded hover:bg-[#F4EFE6]"><ChevronDown className="w-3.5 h-3.5" /></button>
              <button type="button" onClick={() => updateItem(selectedStem.id, { f: !selectedStem.f })} title="Flip" className="p-1 rounded hover:bg-[#F4EFE6]"><FlipHorizontal className="w-3.5 h-3.5" /></button>
              <button type="button" onClick={() => duplicateItem(selectedStem.id)} title="Duplicate" className="p-1 rounded hover:bg-[#F4EFE6]"><Copy className="w-3.5 h-3.5" /></button>
              <button type="button" onClick={() => deleteItem(selectedStem.id)} title="Remove" className="p-1 rounded hover:bg-[#FCF2F1] text-[#9E5650]"><Trash2 className="w-3.5 h-3.5" /></button>
            </div>
          )}

          {/* Desktop bottom dock */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="hidden lg:flex absolute bottom-4 left-1/2 -translate-x-1/2 z-20 items-center gap-1 px-2 py-1.5 rounded-full bg-[#FFFDF9]/94 backdrop-blur-sm border border-[#E5DDD1] shadow-lg text-xs"
          >
            <button type="button" onClick={() => setSmartOpen(true)} className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#5E715C] text-white font-medium hover:bg-[#4C5D4B]">
              <Wand2 className="w-3.5 h-3.5" /> Smart Build
            </button>
            <button type="button" onClick={() => {
              const gen = generateSmartBouquet({ occasionId: 'justbecause', colors: [], recipient: bouquet.recipient, mood: 'joyful', favFlowers: [], arrangeStyle: bouquet.arrangeStyle });
              commit((b) => ({ ...b, items: gen.items, wrap: gen.wrap, ribbon: gen.ribbon }));
              showToast('Surprised you with a fresh mix!');
            }} className="flex items-center gap-1 px-3 py-1.5 rounded-full hover:bg-[#F4EFE6]">
              <Sparkles className="w-3.5 h-3.5 text-[#C4A265]" /> Surprise Me
            </button>
            <button type="button" onClick={() => { commit((b) => ({ ...b, items: autoArrangeItems(b.items, b.arrangeStyle) })); showToast('Balanced your bouquet!'); }} className="px-3 py-1.5 rounded-full hover:bg-[#F4EFE6]">
              Auto-Arrange
            </button>
            <select
              value={bouquet.arrangeStyle}
              onChange={(e) => {
                const st = e.target.value;
                commit((b) => ({ ...b, arrangeStyle: st, items: autoArrangeItems(b.items, st) }));
              }}
              className="px-2 py-1 rounded-full bg-[#FAF7F2] border border-[#E5DDD1] text-xs"
            >
              <option value="round">Round</option>
              <option value="cascading">Cascading</option>
              <option value="wildflower">Wildflower</option>
              <option value="minimalist">Minimalist</option>
            </select>
            <button type="button" onClick={() => setConfirmReset(true)} className="px-2.5 py-1.5 rounded-full hover:bg-[#FCF2F1] text-[#9E5650]">
              Start Fresh
            </button>
          </div>
        </main>

        {/* Desktop Right Inspector */}
        {rightPanelOpen && (
          <aside className="hidden lg:flex w-80 shrink-0 bg-[#FFFDF9] border-l border-[#E5DDD1] flex-col bc-scroll-pane">
            <div className="border-b border-[#E5DDD1]">
              <button type="button" onClick={() => setOpenAcc(openAcc === 'wrap' ? '' : 'wrap')} className="w-full px-4 py-3 flex items-center justify-between text-xs font-semibold text-[#2E2A26] hover:bg-[#FAF7F2]">
                <span className="flex items-center gap-2"><Palette className="w-4 h-4 text-[#5E715C]" /> Templates, Mood & Wrap</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${openAcc === 'wrap' ? 'rotate-180' : ''}`} />
              </button>
              {openAcc === 'wrap' && (
                <div className="px-4 pb-4 space-y-3">
                  {renderTemplatesAndBirthFields()}
                  {renderMoodAndWrapFields()}
                </div>
              )}
            </div>

            <div className="border-b border-[#E5DDD1]">
              <button type="button" onClick={() => setOpenAcc(openAcc === 'card' ? '' : 'card')} className="w-full px-4 py-3 flex items-center justify-between text-xs font-semibold text-[#2E2A26] hover:bg-[#FAF7F2]">
                <span className="flex items-center gap-2"><Edit3 className="w-4 h-4 text-[#CE938E]" /> Handwritten Card & Music</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${openAcc === 'card' ? 'rotate-180' : ''}`} />
              </button>
              {openAcc === 'card' && <div className="px-4 pb-4">{renderCardMusicFields()}</div>}
            </div>

            <div className="border-b border-[#E5DDD1]">
              <button type="button" onClick={() => setOpenAcc(openAcc === 'env' ? '' : 'env')} className="w-full px-4 py-3 flex items-center justify-between text-xs font-semibold text-[#2E2A26] hover:bg-[#FAF7F2]">
                <span className="flex items-center gap-2"><Mail className="w-4 h-4 text-[#C4A265]" /> Envelope, Wax Seal & Delivery</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${openAcc === 'env' ? 'rotate-180' : ''}`} />
              </button>
              {openAcc === 'env' && <div className="px-4 pb-4">{renderEnvelopeFields()}</div>}
            </div>

            <div className="border-b border-[#E5DDD1]">
              <button type="button" onClick={() => setOpenAcc(openAcc === 'meanings' ? '' : 'meanings')} className="w-full px-4 py-3 flex items-center justify-between text-xs font-semibold text-[#2E2A26] hover:bg-[#FAF7F2]">
                <span className="flex items-center gap-2"><Info className="w-4 h-4 text-[#5E715C]" /> Bouquet Meanings ({usedMeanings.length})</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${openAcc === 'meanings' ? 'rotate-180' : ''}`} />
              </button>
              {openAcc === 'meanings' && (
                <div className="px-4 pb-4 space-y-2">
                  {usedMeanings.map((m) => (
                    <div key={m.id} className="p-2 rounded-xl bg-[#FAF7F2] border border-[#E5DDD1]">
                      <p className="text-[11px] font-semibold text-[#2E2A26]">{m.name}</p>
                      <p className="bc-serif italic text-sm text-[#5E715C]">“{m.meaning}”</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </aside>
        )}

        {/* Mobile Docked Split Sheet (NEVER hides the live bouquet above!) */}
        <div
          ref={mobilePanelRef}
          className="lg:hidden shrink-0 bg-[#FFFDF9] border-t border-[#E5DDD1] rounded-t-[20px] shadow-[0_-4px_18px_rgba(46,42,38,0.06)] flex flex-col overflow-hidden z-30"
          style={{
            height: sheetStop === 'closed' ? '28px' : sheetStop === 'half' ? '37dvh' : '64dvh',
            transition: 'height 220ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <div
            role="slider"
            tabIndex={0}
            aria-label="Drag to resize editor panel"
            aria-valuenow={sheetStop === 'closed' ? 0 : sheetStop === 'half' ? 50 : 100}
            onPointerDown={handleSheetPointerDown}
            onPointerMove={handleSheetPointerMove}
            onPointerUp={handleSheetPointerEnd}
            onPointerCancel={handleSheetPointerEnd}
            className="h-7 shrink-0 w-full flex items-center justify-center gap-2 cursor-ns-resize select-none bc-no-tap"
            style={{ touchAction: 'none' }}
          >
            <span className="w-10 h-1 rounded-full bg-[#CFC5B6]" />
          </div>
          {sheetStop !== 'closed' && (
            <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
              {renderMobilePanelBody()}
            </div>
          )}
        </div>

        {/* Mobile Bottom Tab Bar — full feature access with >= 44px thumb targets */}
        <nav className="lg:hidden shrink-0 bg-[#FFFDF9] border-t border-[#E5DDD1] bc-safe-pb z-30">
          <div className="grid grid-cols-5 h-14">
            {[
              { id: 'blooms', label: 'Blooms', icon: Flower2 },
              { id: 'style', label: 'Style', icon: Palette },
              { id: 'card', label: 'Card', icon: Edit3 },
              { id: 'gift', label: 'Gift', icon: Mail },
              { id: 'more', label: 'Layers', icon: Layers },
            ].map(({ id, label, icon: Icon }) => {
              const active = mobileTab === id && sheetStop !== 'closed';
              return (
                <button
                  type="button"
                  key={id}
                  onClick={() => selectMobileTab(id)}
                  className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium bc-no-tap transition-colors ${active ? 'text-[#5E715C]' : 'text-[#746C63]'}`}
                >
                  <Icon className={`w-4.5 h-4.5 ${active ? 'stroke-[2.3]' : 'stroke-[1.7]'}`} />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </div>

      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        bouquet={bouquet}
        settings={settings}
        photoDataUrl={photoDataUrl}
        voiceDataUrl={voiceDataUrl}
        onOpenSettings={() => { setExportOpen(false); setSettingsOpen(true); }}
        showToast={showToast}
      />
      <CollectionModal
        open={collectionOpen}
        onClose={() => setCollectionOpen(false)}
        items={collection}
        onLoad={(d) => { const v = validatePayload(d); if (v) commit(v); }}
        onDuplicate={(entry) => {
          const copy = { ...entry, id: `col_${Date.now().toString(36)}`, savedAt: Date.now() };
          const next = [copy, ...collection];
          setCollection(next); saveCollection(next);
        }}
        onDelete={(id) => {
          const next = collection.filter((x) => x.id !== id);
          setCollection(next); saveCollection(next);
        }}
        onImportFile={handleImportBundle}
      />
      <SmartGeneratorModal
        open={smartOpen}
        onClose={() => setSmartOpen(false)}
        currentRecipient={bouquet.recipient}
        onApply={(gen, keepNote) => {
          commit((b) => ({
            ...b,
            title: gen.title,
            recipient: gen.recipient,
            theme: gen.theme,
            containerMode: gen.containerMode,
            wrap: gen.wrap,
            ribbon: gen.ribbon,
            arrangeStyle: gen.arrangeStyle,
            audio: gen.audio,
            note: keepNote ? b.note : gen.suggestedNote,
            items: gen.items,
          }));
          showToast('Composed your custom bouquet!');
        }}
      />
      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        settings={settings}
        onSave={(s) => { setSettings(s); saveSettings(s); showToast('Settings saved.'); }}
      />
      {confirmReset && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => setConfirmReset(false)}>
          <div className="bg-[#FFFDF9] border border-[#E5DDD1] rounded-3xl p-6 max-w-sm w-full text-center shadow-xl" onClick={(e) => e.stopPropagation()}>
            <h3 className="bc-serif text-2xl font-semibold mb-2">Start Fresh?</h3>
            <p className="text-xs text-[#746C63] mb-5">This clears the current stems from your arrangement table. You can still Undo right afterwards.</p>
            <div className="flex gap-2">
              <button onClick={() => setConfirmReset(false)} className="flex-1 py-2 rounded-full border border-[#E5DDD1] text-xs">Cancel</button>
              <button onClick={() => { commit((b) => ({ ...b, items: [] })); setSelectedId(null); setConfirmReset(false); }} className="flex-1 py-2 rounded-full bg-[#9E5650] text-white text-xs font-medium">Clear Table</button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed top-14 lg:top-auto lg:bottom-16 left-1/2 -translate-x-1/2 z-[120] px-4 py-1.5 rounded-full bg-[#2E2A26]/92 text-white text-xs shadow-lg pointer-events-none">
          {toast}
        </div>
      )}
    </div>
  );
}

export function BloomCraftRoot() {
  return (
    <ErrorBoundary>
      <BloomCraftApp />
    </ErrorBoundary>
  );
}