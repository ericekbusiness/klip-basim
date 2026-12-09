// 9 Ara (ekip): "3D low poly, HD-2D pixel çok güzel" — stil örneği 2/2: HD-2D PİKSEL.
// Sahne: Bölüm Hikâyeleri · Bölüm 1 ilk 12 sn. Dünya 270×480 piksellik tuvale çizilir, 4× büyütülür (keskin piksel);
// üstüne "HD" katmanı: ışık parlaması (bloom), alan derinliği (üst/alt bulanık), vinyet. Basım GitHub'da.
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AbsoluteFill, Audio, Easing, continueRender, delayRender, interpolate, random, staticFile, useCurrentFrame } from 'remotion'
import { loadFont } from '@remotion/google-fonts/PressStart2P'

// 9 Ara: Pixelify Sans'ta B harfi G gibi okunuyordu → Press Start 2P (8 piksellik ızgaraya çizilmiş, Türkçe harfli)
const { fontFamily, waitUntilDone } = loadFont('normal', { weights: ['400'], subsets: ['latin', 'latin-ext'] })

const W = 270
const H = 480
type C = CanvasRenderingContext2D
const BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]
const kenet = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const ara = (f: number, a: number, b: number, e = Easing.inOut(Easing.cubic)) => e(kenet((f - a) / (b - a)))

const kare = (c: C, x: number, y: number, w: number, h: number, renk: string) => {
  c.fillStyle = renk
  c.fillRect(Math.round(x), Math.round(y), Math.max(1, Math.round(w)), Math.max(1, Math.round(h)))
}
const daire = (c: C, cx: number, cy: number, R: number, renk: string, rx = 1) => {
  for (let y = -R; y <= R; y++) {
    const w = Math.floor(Math.sqrt(R * R - y * y) * rx)
    kare(c, cx - w, cy + y, 2 * w + 1, 1, renk)
  }
}
// dither'lı ışık halesi (piksel oyunlarındaki gibi): yakın yoğun, uzak seyrek
const hale = (c: C, cx: number, cy: number, R: number, renk: string, guc = 1) => {
  c.fillStyle = renk
  const x0 = Math.floor(cx - R)
  const y0 = Math.floor(cy - R)
  for (let y = y0; y <= cy + R; y++) {
    for (let x = x0; x <= cx + R; x++) {
      const d = Math.hypot(x - cx, y - cy) / R
      if (d >= 1) continue
      const v = (1 - d) * (1 - d) * guc
      if (v * 16 > BAYER[y & 3][x & 3] + 0.5) c.fillRect(x, y, 1, 1)
    }
  }
}

function tuval(w: number, h: number) {
  const t = document.createElement('canvas')
  t.width = w
  t.height = h
  const c = t.getContext('2d') as C
  c.imageSmoothingEnabled = false
  return { t, c }
}

// ================= 1 · SOKAK (statik katman bir kez çizilir) =================
let SOKAK: HTMLCanvasElement | null = null
function sokakStatik(font: string) {
  if (SOKAK) return SOKAK
  const { t, c } = tuval(W, H)
  const bant = ['#0a0d24', '#111436', '#1a1744', '#261a50', '#34205c', '#42245f']
  for (let y = 0; y < 300; y++) {
    const u = (y / 300) * (bant.length - 1)
    const i = Math.min(bant.length - 2, Math.floor(u))
    const k = u - i
    for (let x = 0; x < W; x++) kare(c, x, y, 1, 1, k * 16 > BAYER[y & 3][x & 3] ? bant[i + 1] : bant[i])
  }
  // yıldız + ay
  for (let i = 0; i < 40; i++) kare(c, random(`y${i}`) * W, random(`yy${i}`) * 150, 1, 1, i % 4 ? '#5d5a8f' : '#cfd3ff')
  hale(c, 205, 62, 34, '#4d4390', 0.7)
  daire(c, 205, 62, 13, '#f3e9c6')
  daire(c, 201, 58, 3, '#d8cba0')
  daire(c, 210, 67, 2, '#d8cba0')
  // uzak şehir
  let x = -4
  let n = 0
  while (x < W) {
    const g = 16 + Math.floor(random(`bg${n}`) * 20)
    const y = 60 + Math.floor(random(`by${n}`) * 80)
    kare(c, x, 262 - y, g, y + 40, '#151a3d')
    kare(c, x, 262 - y, g, 1, '#20285a')
    if (random(`an${n}`) > 0.7) kare(c, x + g / 2, 262 - y - 8, 1, 8, '#20285a')
    for (let wy = 262 - y + 4; wy < 300; wy += 5) for (let wx = x + 2; wx < x + g - 2; wx += 4) {
      const r = random(`w${wx}-${wy}`)
      if (r > 0.78) kare(c, wx, wy, 2, 2, '#ffd27a')
      else if (r > 0.6) kare(c, wx, wy, 2, 2, '#262c5c')
    }
    x += g + 1
    n++
  }
  // sol bina (mavi tuğla) + sağ bina (yeşil, kepenk)
  kare(c, 0, 190, 84, 146, '#2b3358')
  for (let y = 192; y < 336; y += 4) kare(c, 0, y, 84, 1, '#232a4a')
  kare(c, 0, 186, 86, 6, '#1b2140')
  kare(c, 10, 250, 60, 50, '#151a33')
  kare(c, 12, 252, 56, 46, '#1d2445')
  kare(c, 186, 204, 84, 132, '#23402f')
  kare(c, 184, 198, 86, 6, '#17291f')
  kare(c, 194, 250, 66, 70, '#33503d')
  for (let y = 252; y < 320; y += 3) kare(c, 194, y, 66, 1, '#284133')
  // saat dükkânı
  kare(c, 84, 196, 102, 140, '#5a2e2a')
  for (let y = 198; y < 336; y += 4) {
    kare(c, 84, y, 102, 1, '#47231f')
    for (let bx = 84 + ((y / 4) % 2) * 4; bx < 186; bx += 8) kare(c, bx, y, 1, 4, '#47231f')
  }
  kare(c, 82, 192, 106, 6, '#3b1d1a')
  kare(c, 92, 206, 86, 20, '#c9a34a')
  kare(c, 93, 207, 84, 18, '#2a1a12')
  c.font = `8px "${font}"`
  c.textAlign = 'left'
  c.textBaseline = 'top'
  c.fillStyle = '#f5c451'
  c.fillText('SAATÇİ', 111, 212)
  // tente
  for (let i = 0; i < 16; i++) {
    const tx = 88 + i * 6
    kare(c, tx, 228, 6, 11, i % 2 ? '#f1e4c6' : '#b91c1c')
    kare(c, tx + 1, 239, 4, 2, i % 2 ? '#d9c8a2' : '#8f1515')
  }
  // vitrin
  kare(c, 94, 244, 82, 74, '#2a1a12')
  for (let y = 246; y < 316; y++) {
    const k = (y - 246) / 70
    for (let vx = 96; vx < 174; vx++) kare(c, vx, y, 1, 1, k * 16 > BAYER[y & 3][vx & 3] + 4 ? '#e08a2c' : '#ffcf7a')
  }
  kare(c, 96, 276, 78, 2, '#5a3416')
  kare(c, 96, 300, 78, 16, '#4a2a14')
  kare(c, 134, 246, 2, 70, '#2a1a12')
  kare(c, 92, 316, 86, 6, '#3b2418')
  // kaldırım + yol
  kare(c, 0, 336, W, 13, '#2a2f45')
  for (let tx = 0; tx < W; tx += 10) kare(c, tx, 336, 1, 13, '#22263a')
  kare(c, 0, 349, W, 3, '#4a5068')
  for (let y = 352; y < H; y++) {
    const k = (y - 352) / (H - 352)
    for (let vx = 0; vx < W; vx += 1) kare(c, vx, y, 1, 1, k * 16 > BAYER[y & 3][vx & 3] ? '#0b0e1d' : '#121731')
  }
  for (let tx = 6; tx < W; tx += 34) kare(c, tx, 424, 16, 2, '#2f3450')
  // sokak lambası
  kare(c, 51, 192, 2, 144, '#1c1f2e')
  kare(c, 51, 190, 10, 2, '#1c1f2e')
  kare(c, 56, 192, 8, 5, '#2a2f45')
  SOKAK = t
  return t
}

function sokak(c: C, f: number, font: string) {
  c.drawImage(sokakStatik(font), 0, 0)
  const titre = 0.85 + (random(`l${Math.floor(f / 4)}`) * 0.3)
  hale(c, 60, 198, 40, '#ffd9a0', 0.55 * titre)
  kare(c, 57, 197, 6, 2, '#fff2cc')
  // vitrindeki saatler
  ;[[112, 262, 7], [135, 258, 9], [158, 264, 7]].forEach(([x, y, r], i) => {
    daire(c, x, y, r, '#3b2418')
    daire(c, x, y, r - 2, '#fff2cc')
    const a = f * (0.05 + i * 0.03)
    kare(c, x + Math.sin(a) * (r - 3), y - Math.cos(a) * (r - 3), 1, 1, '#1f2937')
    kare(c, x, y, 1, 1, '#1f2937')
  })
  // tezgâhtaki lamba ve ustanın gölgesi
  kare(c, 146, 288, 6, 12, '#3b2418')
  kare(c, 144, 286, 10, 3, '#8f1515')
  // yağmurlu yoldaki yansımalar
  for (let y = 354; y < 470; y += 2) {
    const k = 1 - (y - 354) / 116
    const s = Math.round(Math.sin(y * 0.45 + f * 0.25) * 2)
    c.globalAlpha = 0.5 * k
    kare(c, 98 + s, y, 74, 1, '#ffb85c')
    kare(c, 56 - s, y, 7, 1, '#ffd9a0')
    c.globalAlpha = 0.35 * k
    kare(c, 196 + s, y, 60, 1, '#4f7a5d')
    c.globalAlpha = 1
  }
  // su halkaları
  for (let i = 0; i < 7; i++) {
    const p = (f + random(`h${i}`) * 40) % 40
    const hx = 20 + random(`hx${i}`) * 230
    const hy = 362 + random(`hy${i}`) * 110
    const r = p / 4
    c.globalAlpha = 1 - p / 40
    for (let a = 0; a < 16; a++) kare(c, hx + Math.cos((a / 16) * Math.PI * 2) * r, hy + Math.sin((a / 16) * Math.PI * 2) * r * 0.35, 1, 1, '#8fb4ff')
    c.globalAlpha = 1
  }
  // şemsiyeli anlatıcı (arkası dönük, vitrine bakıyor)
  const b = Math.floor(f / 18) % 2
  const ax = 126
  kare(c, ax + 2, 330, 2, 6, '#1f2937')
  kare(c, ax + 6, 330, 2, 6, '#1f2937')
  kare(c, ax, 318 + b, 10, 13 - b, '#6b4226')
  kare(c, ax + 1, 319 + b, 1, 11, '#7d5030')
  kare(c, ax + 3, 313 + b, 5, 5, '#2b1a10')
  kare(c, ax + 9, 306 + b, 1, 14, '#111')
  for (let y = 0; y <= 9; y++) {
    const w = Math.floor(Math.sqrt(100 - (9 - y) * (9 - y)))
    kare(c, ax + 9 - w, 296 + b + y, 2 * w + 1, 1, y < 3 ? '#c2410c' : '#991b1b')
  }
}

function yagmur(c: C, f: number, guc: number) {
  c.globalAlpha = 0.55 * guc
  for (let i = 0; i < 150; i++) {
    const hiz = 7 + random(`rh${i}`) * 5
    const x = (random(`rx${i}`) * (W + 60) - f * 1.6) % (W + 60)
    const y = (random(`ry${i}`) * H + f * hiz) % H
    const xx = x < 0 ? x + W + 60 : x
    for (let k = 0; k < 6; k++) kare(c, xx - k * 0.35, y - k, 1, 1, '#9cc3ff')
  }
  c.globalAlpha = 1
}

// ================= 2-3 · İÇERİ: KASA =================
let ICERI: HTMLCanvasElement | null = null
function iceriStatik() {
  if (ICERI) return ICERI
  const { t, c } = tuval(W, H)
  kare(c, 0, 0, W, H, '#1d2033')
  for (let x = 0; x < W; x += 12) kare(c, x, 0, 2, 380, '#23273d')
  for (let y = 8; y < 380; y += 16) for (let x = 6; x < W; x += 12) kare(c, x, y + ((x / 12) % 2) * 8, 1, 1, '#2c3150')
  kare(c, 0, 378, W, 44, '#3b2418')
  for (let x = 6; x < W; x += 44) {
    kare(c, x, 384, 36, 32, '#462c1c')
    kare(c, x, 384, 36, 1, '#5a3a24')
  }
  kare(c, 0, 376, W, 3, '#5a3a24')
  for (let y = 422; y < H; y++) for (let x = 0; x < W; x++) kare(c, x, y, 1, 1, Math.floor(x / 30) % 2 ? '#553620' : '#4a2f1b')
  for (let x = 0; x < W; x += 30) kare(c, x, 422, 1, H - 422, '#2e1c10')
  // duvarda babanın fotoğrafı
  kare(c, 10, 38, 30, 38, '#c9a34a')
  kare(c, 12, 40, 26, 34, '#3a3326')
  daire(c, 25, 52, 6, '#8a7a5a')
  kare(c, 17, 60, 16, 14, '#6b5d43')
  // kasa gövdesi
  kare(c, 40, 110, 190, 294, '#2c4a48')
  kare(c, 40, 110, 190, 3, '#3d6461')
  kare(c, 40, 110, 3, 294, '#3d6461')
  kare(c, 227, 110, 3, 294, '#1a2e2d')
  kare(c, 40, 401, 190, 3, '#1a2e2d')
  for (let x = 46; x < 226; x += 12) {
    kare(c, x, 115, 2, 2, '#9fc9c4')
    kare(c, x, 397, 2, 2, '#9fc9c4')
  }
  for (let y = 121; y < 396; y += 12) {
    kare(c, 45, y, 2, 2, '#9fc9c4')
    kare(c, 223, y, 2, 2, '#9fc9c4')
  }
  kare(c, 52, 404, 18, 8, '#111')
  kare(c, 200, 404, 18, 8, '#111')
  // kasanın içi (kapı açılınca görünür)
  kare(c, 52, 122, 166, 270, '#0e1514')
  kare(c, 52, 255, 166, 4, '#1e2725')
  ICERI = t
  return t
}

const KAPI_X = 50
const KAPI_G = 170
function kasa(c: C, f: number, font: string) {
  c.drawImage(iceriStatik(), 0, 0)
  const titre = 0.85 + random(`li${Math.floor(f / 4)}`) * 0.3
  // lambanın sıcak ışığı (sol üstten)
  hale(c, 0, 20, 170, '#ffb867', 0.35 * titre)
  // duvar saati
  daire(c, 246, 56, 14, '#c9a34a')
  daire(c, 246, 56, 11, '#f2e8d2')
  kare(c, 246 + Math.sin(f * 0.08) * 8, 56 - Math.cos(f * 0.08) * 8, 1, 1, '#1f2937')
  kare(c, 246 + Math.sin(f * 0.08) * 4, 56 - Math.cos(f * 0.08) * 4, 1, 1, '#1f2937')
  kare(c, 246, 56, 1, 1, '#1f2937')

  const ac = interpolate(f, [228, 262], [0, 1.32], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) })
  const isik = ara(f, 230, 270)
  // iç ışık + ışık hüzmeleri
  if (ac > 0) {
    hale(c, 135, 250, 120 * isik + 10, '#ffcf7a', 0.9)
    c.globalAlpha = 0.18 * isik
    c.fillStyle = '#ffe2a0'
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + f * 0.004
      c.beginPath()
      c.moveTo(135, 250)
      c.lineTo(135 + Math.cos(a - 0.12) * 260, 250 + Math.sin(a - 0.12) * 260)
      c.lineTo(135 + Math.cos(a + 0.12) * 260, 250 + Math.sin(a + 0.12) * 260)
      c.fill()
    }
    c.globalAlpha = 1
    // raftaki zarf yığını (uçmayanlar)
    for (let i = 0; i < 15; i++) {
      if (f >= 262 + i * 4) continue
      kare(c, 100, 250 - i * 2, 70, 2, i % 2 ? '#f1e4c6' : '#d9c8a2')
    }
  }
  // kapı: sütun sütun (dışa açılan kapının kaba perspektifi)
  const g = KAPI_G * Math.cos(ac)
  const buyu = 18 * Math.sin(ac)
  const ton = ac < 0.35 ? '#33524f' : ac < 0.75 ? '#2b4744' : ac < 1.05 ? '#223a38' : '#1b2f2d'
  for (let x = 0; x < g; x++) {
    const u = x / Math.max(1, g)
    const ust = 118 - buyu * u
    const alt = 394 + buyu * u
    kare(c, KAPI_X + x, ust, 1, alt - ust, ton)
    if (ac < 0.6 && (Math.abs(u - 0.08) < 0.006 || Math.abs(u - 0.92) < 0.006)) kare(c, KAPI_X + x, ust + 16, 1, alt - ust - 32, '#2a4644')
  }
  if (ac > 0.15) for (let k = 0; k < 4; k++) kare(c, KAPI_X + g + k, 118 - buyu - k, 1, 276 + 2 * buyu + 2 * k, '#14201f')
  if (ac < 0.6) {
    kare(c, KAPI_X + g * 0.08, 134, g * 0.84, 1, '#2a4644')
    kare(c, KAPI_X + g * 0.08, 378, g * 0.84, 1, '#3d6461')
  }
  // kadran + kol + ekran (kapıyla birlikte döner)
  const sx = Math.cos(ac)
  if (sx > 0.25) {
    const cx = KAPI_X + KAPI_G * 0.5 * sx
    const cy = 222
    const cevir = interpolate(f, [140, 165, 185, 205, 218], [0, 2.6, -1.1, 1.9, 1.9], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.quad) })
    daire(c, cx, cy, 36, '#8a6d2a', sx)
    daire(c, cx, cy, 33, '#c9a34a', sx)
    daire(c, cx - 3 * sx, cy - 3, 26, '#e0c068', sx)
    daire(c, cx, cy, 24, '#2b2b2b', sx)
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2 + cevir
      const r = i % 6 === 0 ? 22 : 24
      kare(c, cx + Math.sin(a) * r * sx, cy - Math.cos(a) * r, i % 6 === 0 ? 2 : 1, i % 6 === 0 ? 2 : 1, '#f5e6b8')
    }
    daire(c, cx, cy, 6, '#e0c068', sx)
    kare(c, cx - 2, cy - 42, 5, 2, '#e11d48')
    kare(c, cx - 1, cy - 40, 3, 2, '#e11d48')
    // kol
    const kol = interpolate(f, [212, 226], [0, Math.PI / 2], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
    const hx = KAPI_X + KAPI_G * 0.84 * sx
    for (let i = 0; i < 3; i++) {
      const a = kol + (i * Math.PI * 2) / 3
      for (let r = 0; r < 14; r++) kare(c, hx + Math.sin(a) * r * sx, 300 - Math.cos(a) * r, 2, 2, '#b9c6c2')
    }
    daire(c, hx, 300, 4, '#d1dbd8', sx)
    // dijital ekran: 10.12
    if (ac < 0.05) {
      const ex = KAPI_X + KAPI_G * 0.5 - 30
      kare(c, ex, 290, 60, 18, '#0b1f14')
      kare(c, ex, 290, 60, 1, '#1f3d2b')
      const yazi = f < 150 ? '' : f < 165 ? '1' : f < 180 ? '10' : f < 195 ? '10.1' : f < 212 ? '10.12' : 'AÇIK'
      c.font = `8px "${font}"`
      c.textAlign = 'left'
      c.textBaseline = 'top'
      c.fillStyle = f >= 212 ? '#86efac' : '#4ade80'
      c.fillText(yazi, Math.round(ex + 30 - yazi.length * 4), 295)
      if (f >= 195) hale(c, ex + 30, 299, 22, '#4ade80', 0.25)
    }
  }
}

// 15 zarf: 13×9 piksellik çizim, s piksel büyüklükte; dönerken genişliği daralır
function zarf(c: C, cx: number, cy: number, s: number, don: number) {
  const g = Math.cos(don)
  const on = g >= 0
  const wf = Math.max(0.12, Math.abs(g))
  for (let col = 0; col < 13; col++) {
    const x = cx + (col - 6.5) * s * wf
    const w = Math.max(1, s * wf + 0.6)
    for (let row = 0; row < 9; row++) {
      let renk = '#f1e4c6'
      if (row === 0 || row === 8 || col === 0 || col === 12) renk = '#8a7a5a'
      else if (on && row <= 5 && (col === row || col === 12 - row)) renk = '#b7a57c'
      else if (!on) renk = '#d9c8a2'
      if (on && (row === 5 || row === 6) && (col === 6 || col === 7)) renk = row === 5 && col === 6 ? '#e5484d' : '#c0262d'
      kare(c, x, cy + (row - 4.5) * s, w, s, renk)
    }
  }
}

function zarflar(c: C, f: number) {
  for (let i = 0; i < 15; i++) {
    const t = Easing.out(Easing.cubic)(kenet((f - 262 - i * 4) / 52))
    if (t <= 0) continue
    const bx = 135
    const by = 250 - i * 2
    const ex = 34 + (i % 5) * 50 + (Math.floor(i / 5) % 2) * 22
    const ey = 120 + Math.floor(i / 5) * 92 + Math.sin(i * 1.3) * 14
    const x = bx + (ex - bx) * t
    const y = by + (ey - by) * t - Math.sin(t * Math.PI) * 50 + Math.sin(f * 0.1 + i) * 2 * t
    const s = t < 0.45 ? 2 : 3
    zarf(c, x, y, s, (1 - t) * Math.PI * 4 + Math.sin(f * 0.06 + i) * 0.4)
  }
  // ışıltılar
  if (f > 262) for (let i = 0; i < 22; i++) {
    const p = (f + random(`sp${i}`) * 30) % 30
    if (p > 12) continue
    const x = 20 + random(`sx${i}`) * 230
    const y = 90 + random(`sy${i}`) * 300
    const k = p < 6 ? p / 6 : (12 - p) / 6
    c.globalAlpha = k
    kare(c, x, y, 1, 1, '#fff7d6')
    if (k > 0.5) {
      kare(c, x - 2, y, 1, 1, '#f5c451')
      kare(c, x + 2, y, 1, 1, '#f5c451')
      kare(c, x, y - 2, 1, 1, '#f5c451')
      kare(c, x, y + 2, 1, 1, '#f5c451')
    }
    c.globalAlpha = 1
  }
}

function tozlar(c: C, f: number) {
  c.globalAlpha = 0.7
  for (let i = 0; i < 26; i++) {
    const x = (random(`tx${i}`) * 150 + Math.sin(f * 0.02 + i) * 6) % 160
    const y = (random(`ty${i}`) * 260 + f * 0.25 * (1 + (i % 3))) % 260
    kare(c, x, y + 20, 1, 1, '#ffe6b0')
  }
  c.globalAlpha = 1
}

// ================= kamera: kaynak dikdörtgeni =================
function kamera(f: number): { z: number; cx: number; cy: number } {
  if (f < 138) {
    const t = ara(f, 0, 128)
    return { z: 1 + 1.5 * t, cx: 135, cy: 240 + 44 * t }
  }
  if (f < 226) {
    const t = ara(f, 138, 222)
    return { z: 1.12 + 0.38 * t, cx: 135, cy: 236 + 10 * t }
  }
  const t = ara(f, 226, 300)
  const sars = f < 238 ? Math.sin(f * 2.1) * 1.5 : 0
  return { z: 1.5 - 0.48 * t, cx: 135 + sars, cy: 246 - 12 * t }
}

export const StilPiksel: React.FC = () => {
  const frame = useCurrentFrame()
  const ana = useRef<HTMLCanvasElement>(null)
  const parlak = useRef<HTMLCanvasElement>(null)
  const derin = useRef<HTMLCanvasElement>(null)
  const dunya = useRef<ReturnType<typeof tuval> | null>(null)
  const [hazir, setHazir] = useState(false)
  const [kol] = useState(() => delayRender('piksel yazı tipi'))
  const birakildi = useRef(false)
  useEffect(() => {
    waitUntilDone().then(() => setHazir(true))
  }, [])
  useLayoutEffect(() => {
    if (!hazir || !ana.current) return
    if (!dunya.current) dunya.current = tuval(W, H)
    const d = dunya.current.c
    const f = frame
    const ic = f >= 134
    if (!ic) sokak(d, f, fontFamily)
    else {
      kasa(d, f, fontFamily)
      zarflar(d, f)
      tozlar(d, f)
    }
    const b = ana.current.getContext('2d') as C
    b.imageSmoothingEnabled = false
    b.clearRect(0, 0, W, H)
    const { z, cx, cy } = kamera(f)
    const sw = W / z
    const sh = H / z
    b.drawImage(dunya.current.t, cx - sw / 2, cy - sh / 2, sw, sh, 0, 0, W, H)
    if (!ic) yagmur(b, f, 1)
    // şimşek
    const sim = interpolate(f, [36, 39, 50], [0, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
    if (sim > 0) {
      b.globalAlpha = sim * 0.35
      kare(b, 0, 0, W, H, '#dfe8ff')
      b.globalAlpha = 1
    }
    // geçiş: sokaktan içeri (kararma)
    const kara = Math.max(interpolate(f, [116, 134], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) * (f < 134 ? 1 : 0), f >= 134 ? interpolate(f, [134, 148], [1, 0], { extrapolateRight: 'clamp' }) : 0, interpolate(f, [0, 10], [1, 0], { extrapolateRight: 'clamp' }))
    if (kara > 0) {
      b.globalAlpha = kara
      kare(b, 0, 0, W, H, '#05060d')
      b.globalAlpha = 1
    }
    // HD katmanları küçük tuvalde süzülür (1080p'de CSS bulanıklığı basımı ağırlaştırıyordu)
    for (const [r, suzgec] of [[parlak.current, 'brightness(0.75) contrast(2.4) blur(5px)'], [derin.current, 'blur(1.6px)']] as const) {
      if (!r) continue
      const k = r.getContext('2d') as C
      k.filter = 'none'
      k.clearRect(0, 0, W, H)
      k.filter = suzgec
      k.drawImage(ana.current, 0, 0)
      k.filter = 'none'
    }
    if (!birakildi.current) {
      birakildi.current = true
      continueRender(kol)
    }
  }, [frame, hazir, kol])

  const tam: React.CSSProperties = { position: 'absolute', inset: 0, width: 1080, height: 1920, imageRendering: 'pixelated' }
  const maske = 'linear-gradient(180deg, #000 0%, transparent 20%, transparent 80%, #000 100%)'
  return (
    <AbsoluteFill style={{ background: '#05060d', fontFamily }}>
      <Audio src={staticFile('stil/ornek20.m4a')} />
      <canvas ref={ana} width={W} height={H} style={tam} />
      {/* HD katmanı 1: alan derinliği (üst ve alt kenar bulanık) */}
      <canvas ref={derin} width={W} height={H} style={{ ...tam, imageRendering: 'auto', WebkitMaskImage: maske, maskImage: maske }} />
      {/* HD katmanı 2: parlak yerler taşar (bloom) */}
      <canvas ref={parlak} width={W} height={H} style={{ ...tam, imageRendering: 'auto', mixBlendMode: 'screen', opacity: 0.8 }} />
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.5) 100%)' }} />
      {/* başlık: oyun diyalog kutusu gibi */}
      <div style={{ position: 'absolute', top: 60, left: 50, right: 50, padding: '26px 30px 30px', background: 'rgba(12,16,40,0.86)', border: '8px solid #f1e4c6', boxShadow: 'inset 0 0 0 6px #1c2550, 10px 10px 0 rgba(0,0,0,0.55)', textAlign: 'center' }}>
        <div style={{ color: '#f5c451', fontSize: 34, letterSpacing: 2 }}>BÖLÜM 1</div>
        <div style={{ color: '#fff', fontSize: 54, lineHeight: 1.4, marginTop: 14, textShadow: '6px 6px 0 #000' }}>BABAMIN KİLİTLİ KASASI</div>
      </div>
      <PikselEtiket yazi="ŞİFRE: 10 ARALIK" bas={150} son={226} />
      <PikselEtiket yazi="15 MÜHÜRLÜ ZARF" bas={292} son={378} />
      <div style={{ position: 'absolute', right: 44, bottom: 40, color: 'rgba(255,255,255,0.8)', fontSize: 22, textShadow: '3px 3px 0 #000' }}>Bölüm Hikâyeleri · kurgu</div>
    </AbsoluteFill>
  )
}

const PikselEtiket: React.FC<{ yazi: string; bas: number; son: number }> = ({ yazi, bas, son }) => {
  const f = useCurrentFrame()
  if (f < bas || f > son) return null
  // harf harf yazılır (RPG diyalogu gibi)
  const n = Math.floor(interpolate(f, [bas, bas + 18], [0, yazi.length], { extrapolateRight: 'clamp' }))
  return (
    <div style={{ position: 'absolute', left: 90, right: 90, bottom: 330, padding: '22px 30px', background: 'rgba(12,16,40,0.9)', border: '8px solid #f1e4c6', boxShadow: 'inset 0 0 0 6px #1c2550, 10px 10px 0 rgba(0,0,0,0.55)', color: '#fff', fontSize: 44, lineHeight: 1.3, textAlign: 'center' }}>
      {yazi.slice(0, n)}
      <span style={{ opacity: n < yazi.length || Math.floor(f / 8) % 2 ? 1 : 0, color: '#f5c451' }}>▼</span>
    </div>
  )
}
