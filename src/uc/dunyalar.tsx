// Kanal dünyaları: tek motor, kanal başına küçük ayar (gökyüzü, sis, ışık, zemin dokusu, kaide, çevre süsü).
// İstasyonlar x ekseninde ARALIK arayla dizilir (sahne i → x = i·ARALIK); kamera sahneden sahneye uçar.
// Süs (Dekor) istasyonun yerel koordinatında: kaide (0,0,0), kamera +z'de (z≈5-7). Kamera yoluna (z > 2.5) süs konmaz.
import React from 'react'
import * as THREE from 'three'
import { random } from 'remotion'
import { ALTIN, Dd, Gok, Hale, Kb, Kn, Kr, Kt, Mat, Ok, Sl, Tr, V3, Yildizlar, doku } from './temel'
import { NESNE, SoruIsareti } from './nesneler'

export const ARALIK = 13
export const KAIDE_Y = 0.6
const PI = Math.PI
type Dekor = React.FC<{ k: number; t: number; v: string }>

export type Dunya = {
  ad: string
  gok: [string, string, string]            // üst, ufuk, alt
  sis: [string, number, number]
  hemi: [string, string, number]
  amb: number
  anahtar: [string, number, V3]             // yönlü ana ışık: renk, şiddet, istasyona göre yön
  dolgu: [string, number]                   // kameranın yanındaki dolgu ışığı
  yildiz?: boolean
  zemin?: { doku: () => THREE.Texture; renk?: string; isil?: number }   // doku tembel kurulur (tarayıcıda)
  Kaide: React.FC<{ v: string }>
  Dekor: Dekor
  Uzak?: React.FC<{ t: number }>            // kameraya yapışık uzak nesneler (ay, gezegen)
  pus?: string                              // ekranın altına hafif renk perdesi (2B)
}

const r = (k: string) => random(k)

// ════════════════ zemin dokuları (kanvasla bir kez çizilir) ════════════════
const karo = (a: string, b: string, derz: string) => (x: CanvasRenderingContext2D, n: number) => {
  const h = n / 2
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { x.fillStyle = (i + j) % 2 ? a : b; x.fillRect(i * h, j * h, h, h) }
  x.strokeStyle = derz; x.lineWidth = n / 64
  for (let i = 0; i <= 2; i++) { x.beginPath(); x.moveTo(i * h, 0); x.lineTo(i * h, n); x.stroke(); x.beginPath(); x.moveTo(0, i * h); x.lineTo(n, i * h); x.stroke() }
}
const tahta = (renkler: string[], derz: string) => (x: CanvasRenderingContext2D, n: number) => {
  const w = n / 4
  for (let i = 0; i < 4; i++) {
    x.fillStyle = renkler[i % renkler.length]; x.fillRect(i * w, 0, w, n)
    x.fillStyle = 'rgba(0,0,0,0.08)'
    for (let k = 0; k < 6; k++) x.fillRect(i * w + r(`tl${i}${k}`) * w, 0, 2, n)
    x.fillStyle = derz; x.fillRect(i * w, 0, 3, n)
    const y = r(`ty${i}`) * n; x.fillRect(i * w, y, w, 3)
  }
}
const devre = (x: CanvasRenderingContext2D, n: number) => {
  x.fillStyle = '#121c44'; x.fillRect(0, 0, n, n)
  x.strokeStyle = 'rgba(80,140,255,0.25)'; x.lineWidth = 1
  for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo((i * n) / 8, 0); x.lineTo((i * n) / 8, n); x.stroke(); x.beginPath(); x.moveTo(0, (i * n) / 8); x.lineTo(n, (i * n) / 8); x.stroke() }
  x.strokeStyle = '#2ee6ff'; x.lineWidth = n / 120; x.lineCap = 'round'
  for (let k = 0; k < 14; k++) {
    let px = Math.round(r(`dx${k}`) * 8) * (n / 8), py = Math.round(r(`dy${k}`) * 8) * (n / 8)
    x.beginPath(); x.moveTo(px, py)
    for (let s = 0; s < 3; s++) {
      if (r(`dd${k}${s}`) > 0.5) px += (r(`dl${k}${s}`) > 0.5 ? 1 : -1) * (n / 8) * (1 + Math.floor(r(`dm${k}${s}`) * 2))
      else py += (r(`dl${k}${s}`) > 0.5 ? 1 : -1) * (n / 8) * (1 + Math.floor(r(`dm${k}${s}`) * 2))
      x.lineTo(px, py)
    }
    x.stroke()
    x.fillStyle = '#9ff6ff'; x.beginPath(); x.arc(px, py, n / 60, 0, PI * 2); x.fill()
  }
}
const benekli = (zemin: string, benekler: string[], adet = 900, boy = 3) => (x: CanvasRenderingContext2D, n: number) => {
  x.fillStyle = zemin; x.fillRect(0, 0, n, n)
  for (let i = 0; i < adet; i++) { x.fillStyle = benekler[i % benekler.length]; x.fillRect(r(`bx${i}${zemin}`) * n, r(`by${i}${zemin}`) * n, boy, boy * (1 + r(`bh${i}`) * 2)) }
}
const tasKaro = (zemin: string, derz: string, yildiz: string) => (x: CanvasRenderingContext2D, n: number) => {
  x.fillStyle = zemin; x.fillRect(0, 0, n, n)
  x.strokeStyle = derz; x.lineWidth = n / 70
  x.strokeRect(0, 0, n, n)
  // sekiz köşeli yıldız (Osmanlı karo motifi)
  x.fillStyle = yildiz
  const c = n / 2, R = n * 0.28
  x.beginPath()
  for (let i = 0; i < 16; i++) { const a = (i * PI) / 8, q = i % 2 ? R * 0.62 : R; x.lineTo(c + Math.cos(a) * q, c + Math.sin(a) * q) }
  x.closePath(); x.fill()
  x.fillStyle = derz; x.beginPath(); x.arc(c, c, R * 0.22, 0, PI * 2); x.fill()
  for (const [px, py] of [[0, 0], [n, 0], [0, n], [n, n]]) { x.beginPath(); x.arc(px, py, n * 0.12, 0, PI * 2); x.fill() }
}
const pencereler = (x: CanvasRenderingContext2D, n: number) => {
  x.fillStyle = '#0d1424'; x.fillRect(0, 0, n, n)
  const s = 8
  for (let i = 0; i < s; i++) for (let j = 0; j < s; j++) {
    const yan = r(`pw${i}-${j}`) > 0.45
    x.fillStyle = yan ? (r(`pc${i}-${j}`) > 0.5 ? '#ffd98a' : '#fff1c9') : '#1c2a44'
    x.fillRect((i * n) / s + n / 40, (j * n) / s + n / 32, n / s - n / 20, n / s - n / 16)
  }
}
const kilimDoku = (x: CanvasRenderingContext2D, n: number) => {
  const renk = ['#b91c1c', '#0f766e', '#f5deb3', '#7c2d12', '#facc15']
  x.fillStyle = '#b91c1c'; x.fillRect(0, 0, n, n)
  for (let b = 0; b < 4; b++) {
    const y = (b * n) / 4
    x.fillStyle = renk[(b + 1) % 5]; x.fillRect(0, y + n / 32, n, n / 6)
    for (let i = 0; i < 4; i++) {
      const cx = (i + 0.5) * (n / 4), cy = y + n / 8
      x.fillStyle = renk[(b + i + 2) % 5]
      x.beginPath(); x.moveTo(cx, cy - n / 14); x.lineTo(cx + n / 14, cy); x.lineTo(cx, cy + n / 14); x.lineTo(cx - n / 14, cy); x.closePath(); x.fill()
    }
  }
}

const ZeminDuz: React.FC<{ z: NonNullable<Dunya['zemin']> }> = ({ z }) => {
  const tx = z.doku()
  return (
  <mesh rotation={[-PI / 2, 0, 0]} position={[ARALIK * 4, 0, -20]} receiveShadow>
    <planeGeometry args={[ARALIK * 8 + 120, 110]} />
    <meshStandardMaterial map={tx} color={z.renk ?? '#ffffff'} roughness={0.92} metalness={0}
      emissive={z.isil ? '#ffffff' : '#000000'} emissiveMap={z.isil ? tx : null} emissiveIntensity={z.isil ?? 0} />
  </mesh>
  )
}
export const Zemin: React.FC<{ d: Dunya }> = ({ d }) => (d.zemin ? <ZeminDuz z={d.zemin} /> : null)
const tekrar = (birim: number): [number, number] => [(ARALIK * 8 + 120) / birim, 110 / birim]

// ════════════════ ortak süs parçaları ════════════════
const Bulut: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={s}>
    <Kr rr={0.9} c="#ffffff" ei={0.15} g={false} />
    <Kr p={[0.95, -0.2, 0.1]} rr={0.65} c="#ffffff" ei={0.15} g={false} />
    <Kr p={[-0.9, -0.25, 0]} rr={0.6} c="#f8fafc" ei={0.15} g={false} />
    <Kr p={[0.3, 0.45, -0.2]} rr={0.6} c="#ffffff" ei={0.15} g={false} />
  </group>
)
const Cam: React.FC<{ p: V3; s?: number; c?: string }> = ({ p, s = 1, c = '#2d5a4a' }) => (
  <group position={p} scale={s}>
    <Sl p={[0, 0.35, 0]} rr={[0.1, 0.16]} h={0.7} n={6} c="#5a3d2b" />
    <Kn p={[0, 1.2, 0]} rr={0.85} h={1.3} n={7} c={c} />
    <Kn p={[0, 1.9, 0]} rr={0.65} h={1.1} n={7} c={c} />
    <Kn p={[0, 2.55, 0]} rr={0.42} h={0.9} n={7} c={c} />
  </group>
)
const Yuvarlak: React.FC<{ p: V3; s?: number; c?: string; c2?: string }> = ({ p, s = 1, c = '#4ade80', c2 = '#22c55e' }) => (
  <group position={p} scale={s}>
    <Sl p={[0, 0.5, 0]} rr={[0.12, 0.18]} h={1.0} n={6} c="#7c4a24" />
    <Kr p={[0, 1.35, 0]} rr={0.7} c={c} ro={0.85} />
    <Kr p={[0.4, 1.1, 0.2]} rr={0.45} c={c2} ro={0.85} />
    <Kr p={[-0.4, 1.15, -0.1]} rr={0.48} c={c2} ro={0.85} />
  </group>
)
const Halka: React.FC<{ v: string; rr?: number; y?: number; ei?: number }> = ({ v, rr = 1.25, y = 0.02, ei = 1.2 }) => (
  <Tr p={[0, y, 0]} r={[PI / 2, 0, 0]} rr={rr} t={0.035} n={3} k={32} c={v} ei={ei} g={false} />
)

// ════════════════ 06 · Bunu Biliyor muydun? — "Bilgi Bahçesi" (gündüz, sarı + kraliyet mavisi) ════════════════
const k06: Dunya = {
  ad: 'bilgi-bahcesi',
  gok: ['#3b86f0', '#9ccdff', '#bfe0ff'], sis: ['#b9dbff', 20, 62], hemi: ['#ffffff', '#9fb8dd', 1.6], amb: 0.3,
  anahtar: ['#fff1d6', 3.2, [4, 8, 6]], dolgu: ['#ffffff', 1.2],
  zemin: { doku: () => doku('z06', 256, tekrar(3), karo('#ffdc7a', '#b3d8ff', '#f8fbff')) },
  Kaide: ({ v }) => (
    <group>
      <Sl p={[0, 0.25, 0]} rr={[0.95, 1.05]} h={0.5} n={12} c="#facc15" ro={0.6} />
      <Sl p={[0, 0.53, 0]} rr={1.0} h={0.1} n={12} c={v} />
      <Sl p={[0, 0.585, 0]} rr={0.9} h={0.03} n={12} c="#ffffff" />
    </group>
  ),
  Dekor: ({ k, t, v }) => (
    <group>
      <group position={[-4.6, 2.6 + Math.sin(t + k) * 0.2, -5]} scale={1.5} rotation={[0, 0.4, 0.15]}><SoruIsareti v={k % 2 ? '#2563eb' : '#facc15'} t={t * 0.4} /></group>
      <group position={[5.0, 3.4 + Math.sin(t * 0.8 + k) * 0.25, -7]} scale={1.2} rotation={[0, -0.4, -0.1]}><SoruIsareti v={k % 2 ? '#facc15' : '#2563eb'} t={t * 0.4 + 1} /></group>
      <group position={[-5.5, 4.2, -9]} scale={1.1}>{React.createElement(NESNE.gezegen, { t: t * 0.5, v })}</group>
      <Bulut p={[-5, 9.5, -24]} s={2.2} /><Bulut p={[6, 10.5, -28]} s={2.6} /><Bulut p={[0.5, 12.5, -34]} s={3} />
      <Yuvarlak p={[-6.2, 0, -6]} s={1.6} /><Yuvarlak p={[6.6, 0, -9]} s={2} c="#86efac" />
      {[0, 1, 2, 3].map((i) => (
        <Kt key={i} p={[-4.6 + i * 0.75 + (i > 1 ? 7.4 : 0), 0.3, -4.4 - (i % 2) * 0.6]} r={[0, r(`kup${k}${i}`) * 1.5, 0]} b={[0.6, 0.6, 0.6]}
          c={['#ef4444', '#3b82f6', '#facc15', '#22c55e'][(i + k) % 4]} ro={0.6} />
      ))}
      <Halka v={v} />
    </group>
  ),
}

// ════════════════ 07 · Tarihte Bugün — "Tarih Müzesi" (lacivert duvar, altın, mermer) ════════════════
const k07: Dunya = {
  ad: 'tarih-muzesi',
  gok: ['#16224a', '#2b3a6b', '#16224a'], sis: ['#22305e', 14, 40], hemi: ['#ffe9c7', '#3a2d20', 1.55], amb: 0.3,
  anahtar: ['#ffe2b0', 3.0, [3, 7, 6]], dolgu: ['#fff3dd', 1.3],
  zemin: { doku: () => doku('z07', 256, tekrar(2.4), karo('#efe4cc', '#bfa57a', '#8f7650')) },
  Kaide: () => (
    <group>
      <Kt p={[0, 0.27, 0]} b={[1.5, 0.54, 1.5]} c="#f1ece2" ro={0.5} />
      <Kt p={[0, 0.56, 0]} b={[1.62, 0.08, 1.62]} {...ALTIN} />
      <Kt p={[0, 0.04, 0]} b={[1.7, 0.08, 1.7]} c="#d8cfbf" />
    </group>
  ),
  Dekor: ({ k, t, v }) => (
    <group>
      <Kt p={[0, 4, -7.2]} b={[ARALIK + 0.02, 8, 0.4]} c="#24336a" g={false} />
      <Kt p={[0, 1.0, -6.95]} b={[ARALIK, 2, 0.12]} c="#1b2754" g={false} />
      <Kt p={[0, 2.05, -6.9]} b={[ARALIK, 0.1, 0.16]} {...ALTIN} g={false} />
      <Kt p={[0, 7.3, -6.9]} b={[ARALIK, 0.16, 0.2]} {...ALTIN} g={false} />
      {[-4.6, 4.6].map((x) => (
        <group key={x} position={[x, 0, -5.4]}>
          <Kt p={[0, 0.15, 0]} b={[1.0, 0.3, 1.0]} c="#e9e2d3" />
          <Sl p={[0, 3.2, 0]} rr={0.38} h={6} n={10} c="#f3efe6" ro={0.6} />
          <Kt p={[0, 6.3, 0]} b={[1.0, 0.3, 1.0]} c="#e9e2d3" />
        </group>
      ))}
      {[-2.4, 2.4].map((x, i) => (
        <group key={x} position={[x, 3.9, -6.9]}>
          <Kt b={[2.2, 1.6, 0.1]} {...ALTIN} g={false} />
          <Kt p={[0, 0, 0.06]} b={[1.95, 1.35, 0.02]} c={['#7c2d12', '#1e3a5f', '#365314'][(k + i) % 3]} e={['#b45309', '#2563eb', '#4d7c0f'][(k + i) % 3]} ei={0.25} g={false} />
          <Kr p={[0.2, 0.1, 0.08]} rr={0.3} s={[1, 1, 0.1]} c="#fde68a" ei={0.3} g={false} />
          <Hale p={[0, 1.1, 0.3]} c="#ffd79a" s={2.6} o={0.35} />
        </group>
      ))}
      {[-1.4, 1.4].map((x) => (
        <group key={'d' + x} position={[x, 0, 1.3]}>
          <Sl p={[0, 0.45, 0]} rr={0.04} h={0.9} {...ALTIN} />
          <Kr p={[0, 0.92, 0]} rr={0.07} d={0} {...ALTIN} />
        </group>
      ))}
      <Tr p={[0, 0.8, 1.3]} rr={1.4} t={0.035} n={4} k={12} arc={PI} r={[0, 0, PI]} c="#9f1239" s={[1, 0.18, 1]} />
      <group position={[-3.6, 0, -3.2]} scale={0.9}>{React.createElement(NESNE['kum-saati'], { t: t * 0.6, v })}</group>
      <Halka v={v} rr={1.3} ei={0.9} />
    </group>
  ),
}

// ════════════════ 13 · Osmanlı Hikâyeleri — "Saray avlusu, akşam" (taş, kubbe, minare, kızıl + altın) ════════════════
const Minare: React.FC<{ p: V3; h?: number }> = ({ p, h = 8 }) => (
  <group position={p}>
    <Sl p={[0, 0.6, 0]} rr={0.5} h={1.2} n={8} c="#e9d8b6" />
    <Sl p={[0, h / 2, 0]} rr={[0.26, 0.32]} h={h} n={10} c="#f1e3c6" />
    <Tr p={[0, h * 0.72, 0]} r={[PI / 2, 0, 0]} rr={0.45} t={0.08} n={4} k={12} c="#e9d8b6" />
    <Kn p={[0, h + 0.9, 0]} rr={0.34} h={1.8} n={10} c="#7d8db0" />
    <Sl p={[0, h + 1.95, 0]} rr={0.025} h={0.3} {...ALTIN} />
  </group>
)
const Kemerli: React.FC<{ x0: number; adet: number; z: number }> = ({ x0, adet, z }) => (
  <group>
    {Array.from({ length: adet + 1 }, (_, i) => <Sl key={i} p={[x0 + i * 2, 1.4, z]} rr={0.17} h={2.8} n={8} c="#efe0c2" />)}
    {Array.from({ length: adet }, (_, i) => (
      <group key={'k' + i}>
        <Tr p={[x0 + i * 2 + 1, 2.8, z]} rr={1} t={0.14} n={4} k={10} arc={PI} c={i % 2 ? '#9f1239' : '#f1e3c6'} />
        <Kt p={[x0 + i * 2 + 1, 3.95, z]} b={[2, 0.5, 0.3]} c="#e9d8b6" g={false} />
      </group>
    ))}
    <Kt p={[x0 + adet, 4.3, z]} b={[adet * 2 + 0.4, 0.2, 0.5]} c="#c9a24a" g={false} />
  </group>
)
const Fener: React.FC<{ p: V3; t: number; k: number }> = ({ p, t, k }) => (
  <group position={p}>
    <Sl p={[0, 0.5, 0]} rr={0.01} h={1} c="#5b4a2a" g={false} />
    <Kr p={[0, -0.05, 0]} rr={0.17} d={0} s={[1, 1.3, 1]} c="#ffb347" ei={1.6 + Math.sin(t * 5 + k) * 0.2} g={false} />
    <Kn p={[0, 0.2, 0]} rr={0.15} h={0.15} n={6} {...ALTIN} g={false} />
    <Hale c="#ffae5c" s={1.3} o={0.55} />
  </group>
)
const Selvi: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={s}>
    <Sl p={[0, 0.3, 0]} rr={0.08} h={0.6} n={5} c="#5a3d2b" />
    <Kr p={[0, 1.8, 0]} rr={0.55} s={[0.8, 2.6, 0.8]} c="#2f5d3a" ro={0.9} />
  </group>
)
const k13: Dunya = {
  ad: 'osmanli-avlu',
  gok: ['#2e1a52', '#f2936a', '#f7b588'], sis: ['#e9997a', 18, 50], hemi: ['#ffd9b5', '#5b3a2e', 1.5], amb: 0.3,
  anahtar: ['#ffc587', 3.0, [-5, 6, 5]], dolgu: ['#ffe8d0', 1.3],
  zemin: { doku: () => doku('z13', 256, tekrar(2.2), tasKaro('#e8d4ab', '#b98a5e', '#c2553f')) },
  Kaide: ({ v }) => (
    <group>
      <Sl p={[0, 0.06, 0]} rr={1.15} h={0.12} n={8} c="#d8c39a" />
      <Sl p={[0, 0.3, 0]} rr={0.95} h={0.4} n={8} c="#f3ead8" ro={0.6} />
      <Sl p={[0, 0.3, 0]} rr={0.96} h={0.12} n={8} c="#9f1239" />
      <Sl p={[0, 0.55, 0]} rr={1.02} h={0.1} n={8} {...ALTIN} />
      <Halka v={v} rr={1.4} ei={0.6} />
    </group>
  ),
  Dekor: ({ k, t }) => (
    <group>
      <Kemerli x0={-6} adet={6} z={-5.6} />
      {/* cami: kaide + kasnak + ana kubbe + yarım kubbeler + iki minare */}
      <group position={[k % 2 ? 1.5 : -1, 0, -14]}>
        <Kt p={[0, 2, 0]} b={[9, 4, 6]} c="#e7d3b0" />
        <Sl p={[0, 4.6, 0]} rr={2.9} h={1.2} n={16} c="#efdcb8" />
        <Kb p={[0, 5.2, 0]} rr={2.9} w={16} hh={6} c="#8b9bbb" />
        <Sl p={[0, 8.3, 0]} rr={0.04} h={0.6} {...ALTIN} />
        <Tr p={[0, 8.75, 0]} rr={0.22} t={0.05} arc={PI * 1.4} r={[0, 0, 0.9]} {...ALTIN} />
        {[-3.4, 3.4].map((x) => <Kb key={x} p={[x, 4, 0]} rr={1.5} w={12} hh={5} c="#8b9bbb" />)}
        {[-3.4, -1.2, 1.2, 3.4].map((x) => <Kt key={'p' + x} p={[x, 1.4, 3.02]} b={[0.7, 1.4, 0.05]} c="#ffb35c" ei={0.9} g={false} />)}
        <Minare p={[-5.6, 0, 1]} h={9} /><Minare p={[5.6, 0, 1]} h={9} />
      </group>
      <Fener p={[-2.5, 3.2, -5.4]} t={t} k={k} /><Fener p={[2.5, 3.2, -5.4]} t={t} k={k + 1} />
      <Selvi p={[-6.8, 0, -3]} s={1.3} /><Selvi p={[6.8, 0, -3.5]} s={1.5} />
      {/* şadırvan havuzu hissi: alçak taş çerçeve */}
      <Sl p={[4, 0.15, -2.6]} rr={0.9} h={0.3} n={8} c="#d8c39a" />
      <Sl p={[4, 0.29, -2.6]} rr={0.78} h={0.04} n={8} c="#5fb3c9" e="#2b8aa3" ei={0.3} />
    </group>
  ),
  Uzak: ({ t }) => (
    <group>
      <group position={[-14, 15, -40]} rotation={[0, 0, 0.5]}>{React.createElement(NESNE.ay, { t: t * 0.2, v: '#fff' })}</group>
    </group>
  ),
}

// ════════════════ 08 · Yapay Zekâ Gündemi — "Devre şehri" (lacivert + camgöbeği ışık) ════════════════
const Sunucu: React.FC<{ p: V3; h: number; t: number; k: number }> = ({ p, h, t, k }) => (
  <group position={p}>
    <Kt p={[0, h / 2, 0]} b={[1.2, h, 1.2]} c="#25305a" ro={0.5} />
    {Array.from({ length: Math.floor(h / 0.6) }, (_, i) => (
      <Kt key={i} p={[0, 0.35 + i * 0.6, 0.61]} b={[0.9, 0.06, 0.02]} c={i % 3 ? '#22d3ee' : '#a78bfa'} ei={((Math.floor(t * 4) + i + k) % 5) ? 1.4 : 0.3} g={false} />
    ))}
  </group>
)
const k08: Dunya = {
  ad: 'devre-sehri',
  gok: ['#0b1238', '#3046a8', '#0b1238'], sis: ['#1a2a66', 12, 40], hemi: ['#a6c4ff', '#24205a', 1.7], amb: 0.35,
  anahtar: ['#d8e8ff', 2.8, [3, 8, 6]], dolgu: ['#b5f5ff', 1.5],
  zemin: { doku: () => doku('z08', 256, tekrar(4), devre), isil: 0.55 },
  Kaide: ({ v }) => (
    <group>
      <Sl p={[0, 0.25, 0]} rr={[1.0, 1.1]} h={0.5} n={6} c="#2a3566" ro={0.5} />
      <Sl p={[0, 0.54, 0]} rr={1.02} h={0.08} n={6} c="#22d3ee" ei={1.2} />
      <Sl p={[0, 0.585, 0]} rr={0.92} h={0.02} n={6} c="#1e293b" />
      <Halka v={v} rr={1.5} ei={1.5} />
    </group>
  ),
  Dekor: ({ k, t }) => (
    <group>
      <Sunucu p={[-4.4, 0, -4]} h={3.6} t={t} k={k} /><Sunucu p={[4.6, 0, -4.6]} h={4.2} t={t} k={k + 2} />
      <Sunucu p={[-2.2, 0, -8]} h={5.4} t={t} k={k + 1} /><Sunucu p={[2.8, 0, -9.5]} h={6.6} t={t} k={k + 3} />
      {[-6, 6.5].map((x) => <Kt key={x} p={[x, 4, -12]} b={[0.12, 8, 0.12]} c="#67e8f9" ei={2} g={false} />)}
      {Array.from({ length: 6 }, (_, i) => (
        <Kt key={i} p={[-4 + r(`kx${k}${i}`) * 8, 1.8 + r(`ky${k}${i}`) * 3 + Math.sin(t * 1.3 + i) * 0.25, -2.6 - r(`kz${k}${i}`) * 4]}
          r={[t * 0.5 + i, t * 0.7 + i, 0]} b={[0.22, 0.22, 0.22]} c={i % 2 ? '#22d3ee' : '#a78bfa'} ei={1.4} g={false} />
      ))}
      <Tr p={[0, 1.3, 0]} r={[PI / 2 + 0.25 * Math.sin(t * 0.7), 0, 0]} rr={1.6} t={0.025} n={3} k={40} c="#67e8f9" ei={1.6} g={false} />
      <Tr p={[0, 1.1, 0]} r={[PI / 2, 0.3 * Math.sin(t * 0.9), 0]} rr={1.9} t={0.02} n={3} k={40} c="#a78bfa" ei={1.4} g={false} />
      <Hale p={[0, 0.3, -1]} c="#22d3ee" s={5} o={0.18} />
    </group>
  ),
}

// ════════════════ 09 · Gece Hikâyeleri — "Sisli gece ormanı" (dolunay, tek ışıklı ev) ════════════════
const k09: Dunya = {
  ad: 'gece-ormani',
  gok: ['#0d1638', '#46508e', '#2a3160'], sis: ['#3e4778', 10, 34], hemi: ['#aebfff', '#2e2948', 1.55], amb: 0.35,
  anahtar: ['#d6e0ff', 2.6, [-4, 8, 4]], dolgu: ['#ffd6a0', 1.3],
  yildiz: true,
  zemin: { doku: () => doku('z09', 256, tekrar(3), benekli('#33524c', ['#2a443f', '#3f6359', '#4b6e57'], 1200, 3)) },
  Kaide: ({ v }) => (
    <group>
      <Sl p={[0, 0.28, 0]} rr={[0.85, 1.0]} h={0.56} n={9} c="#6b4a2b" ro={0.9} />
      <Sl p={[0, 0.565, 0]} rr={0.84} h={0.02} n={9} c="#c49a6c" />
      <Tr p={[0, 0.58, 0]} r={[PI / 2, 0, 0]} rr={0.5} t={0.02} n={3} k={9} c="#8b6a45" g={false} />
      <Tr p={[0, 0.58, 0]} r={[PI / 2, 0, 0]} rr={0.25} t={0.02} n={3} k={9} c="#8b6a45" g={false} />
      {[0, 2.1, 4.2].map((a) => <Kt key={a} p={[Math.sin(a) * 1.0, 0.08, Math.cos(a) * 1.0]} r={[0, -a, 0]} b={[0.18, 0.16, 0.6]} c="#5a3d22" />)}
      <Halka v={v} rr={1.45} ei={0.7} />
    </group>
  ),
  Dekor: ({ k, t }) => (
    <group>
      {Array.from({ length: 9 }, (_, i) => {
        const x = (i % 2 ? 1 : -1) * (3.2 + r(`ax${k}${i}`) * 3.5), z = -1.5 - r(`az${k}${i}`) * 10
        return <Cam key={i} p={[x, 0, z]} s={1.2 + r(`as${k}${i}`) * 1.2} c={i % 3 ? '#24493f' : '#2f5a4c'} />
      })}
      <group position={[k % 2 ? -1.5 : 1.5, 0, -11]}>
        <Kt p={[0, 1.5, 0]} b={[3.2, 3, 2.4]} c="#4b4258" />
        <Sl p={[0, 3.6, 0]} r={[0, 0, PI / 2]} rr={1.8} h={3.6} n={3} s={[1, 1, 1.3]} c="#2d2638" />
        <Kt p={[0.7, 1.8, 1.22]} b={[0.7, 0.8, 0.04]} c="#ffd27a" ei={2} g={false} />
        <Kt p={[-0.8, 0.8, 1.22]} b={[0.6, 1.6, 0.04]} c="#2a2232" g={false} />
        <Hale p={[0.7, 1.8, 1.5]} c="#ffb347" s={3} o={0.55} />
      </group>
      {Array.from({ length: 6 }, (_, i) => (
        <group key={i} position={[-3 + r(`fx${k}${i}`) * 6 + Math.sin(t * 0.7 + i) * 0.4, 0.8 + r(`fy${k}${i}`) * 1.8 + Math.sin(t * 1.1 + i * 2) * 0.25, -1.5 - r(`fz${k}${i}`) * 4]}>
          <Kr rr={0.035} d={0} c="#fef08a" ei={2.5} g={false} />
          <Hale c="#fde047" s={0.5} o={0.6 + Math.sin(t * 3 + i) * 0.3} />
        </group>
      ))}
      <Hale p={[-2, 0.4, -4]} c="#c7d2fe" s={8} o={0.12} /><Hale p={[3, 0.5, -7]} c="#c7d2fe" s={10} o={0.12} />
    </group>
  ),
  Uzak: () => (
    <group position={[10, 13, -42]}>
      <Kr rr={3.2} d={2} c="#fff6dc" e="#fff1c4" ei={1.2} g={false} />
      <Hale c="#e8eeff" s={22} o={0.5} sis={false} />
    </group>
  ),
}

// ════════════════ 10 · İtiraf Odası — "Loş oda, kapı aralığından ışık" (kızıl + kömür) ════════════════
const k10: Dunya = {
  ad: 'itiraf-odasi',
  gok: ['#1a1216', '#2e1c24', '#1a1216'], sis: ['#2a1a22', 11, 30], hemi: ['#ffd6e0', '#3a2228', 1.6], amb: 0.35,
  anahtar: ['#ffcf9a', 2.8, [4, 7, 5]], dolgu: ['#ffe2cc', 1.4],
  zemin: { doku: () => doku('z10', 256, tekrar(3), tahta(['#6b4230', '#5d3828', '#74493a', '#623c2b'], '#3a2219')) },
  Kaide: ({ v }) => (
    <group>
      <Sl p={[0, 0.02, 0]} rr={1.6} h={0.03} n={20} c="#7f1d1d" />
      <Tr p={[0, 0.04, 0]} r={[PI / 2, 0, 0]} rr={1.45} t={0.03} n={3} k={24} {...ALTIN} g={false} />
      <Sl p={[0, 0.12, 0]} rr={0.45} h={0.08} n={10} c="#4a2a1c" />
      <Sl p={[0, 0.34, 0]} rr={0.08} h={0.44} n={8} c="#4a2a1c" />
      <Sl p={[0, 0.56, 0]} rr={0.9} h={0.08} n={14} c="#5c3424" ro={0.5} />
      <Halka v={v} rr={1.0} y={0.61} ei={0.8} />
    </group>
  ),
  Dekor: ({ k, t }) => (
    <group>
      <Kt p={[0, 3.5, -6.2]} b={[ARALIK + 0.02, 7, 0.3]} c="#4a2c38" g={false} />
      <Kt p={[0, 0.7, -6.0]} b={[ARALIK, 1.4, 0.1]} c="#3a2029" g={false} />
      <Kt p={[0, 1.45, -5.95]} b={[ARALIK, 0.08, 0.14]} c="#8a5a3c" g={false} />
      <group position={[k % 2 ? -2.6 : 2.6, 0, -5.9]}>
        <Kt p={[0, 1.6, 0]} b={[1.7, 3.3, 0.12]} c="#3b1c14" g={false} />
        <Kt p={[0.05, 1.55, 0.08]} r={[0, -0.12, 0]} b={[1.45, 3.05, 0.1]} c="#7a2e24" />
        <Kt p={[-0.6, 1.55, 0.05]} b={[0.06, 3.05, 0.04]} c="#ffcf7a" ei={2.2} g={false} />
        <Kt p={[0, 0.03, 0.2]} b={[1.4, 0.04, 0.3]} c="#ffcf7a" ei={1.8} g={false} />
        <Sl p={[0.45, 1.5, 0.16]} r={[PI / 2, 0, 0]} rr={0.07} h={0.04} {...ALTIN} />
        <Kt p={[0.45, 1.36, 0.17]} b={[0.04, 0.12, 0.02]} c="#ffcf7a" ei={3} g={false} />
        <Hale p={[0.45, 1.4, 0.4]} c="#ffb347" s={1.2} o={0.8} />
        <Hale p={[-0.6, 1.6, 0.4]} c="#ffb347" s={3.2} o={0.35} />
      </group>
      <group position={[-4.4, 0, -3]} rotation={[0, 0.6, 0]}>
        <Kt p={[0, 0.4, 0]} b={[1.2, 0.5, 1.1]} c="#8b1d2c" />
        <Kt p={[0, 1.0, -0.45]} b={[1.2, 1.0, 0.25]} c="#8b1d2c" />
        <Kt p={[-0.55, 0.75, 0]} b={[0.2, 0.45, 1.1]} c="#7a1826" /><Kt p={[0.55, 0.75, 0]} b={[0.2, 0.45, 1.1]} c="#7a1826" />
      </group>
      <group position={[4.4, 0, -3.6]}>
        <Sl p={[0, 1.2, 0]} rr={0.04} h={2.4} c="#2b2b2b" /><Sl p={[0, 0.03, 0]} rr={0.3} h={0.06} c="#2b2b2b" />
        <Sl p={[0, 2.5, 0]} rr={[0.28, 0.45]} h={0.45} n={8} acik c="#f5d0a9" e="#ffb86b" ei={0.9} />
        <Hale p={[0, 2.4, 0]} c="#ffb86b" s={3.5} o={0.5} />
      </group>
      {Array.from({ length: 5 }, (_, i) => (
        <Kt key={i} p={[-3 + r(`nx${k}${i}`) * 6, 1.8 + r(`ny${k}${i}`) * 2.6 + Math.sin(t * 0.9 + i) * 0.2, -2.5 - r(`nz${k}${i}`) * 3]}
          r={[0.3 + Math.sin(t * 0.6 + i) * 0.4, t * 0.4 + i, Math.sin(t * 0.5 + i) * 0.5]} b={[0.42, 0.55, 0.01]} c="#fbf1d8" ei={0.2} g={false} />
      ))}
    </group>
  ),
}

// ════════════════ 11 · Para ve Girişim — "Şehir terası, altın saat" (yeşil + altın) ════════════════
const Bina: React.FC<{ p: V3; b: V3 }> = ({ p, b }) => {
  const tx = doku('pencere', 128, [1, 1], pencereler)
  return (
    <mesh position={[p[0], b[1] / 2, p[2]]}>
      <boxGeometry args={b} />
      <meshStandardMaterial color="#c8d2e2" map={tx} emissive="#ffffff" emissiveMap={tx} emissiveIntensity={0.55} roughness={0.6} flatShading />
    </mesh>
  )
}
const k11: Dunya = {
  ad: 'sehir-terasi',
  gok: ['#3a78d6', '#ffd49a', '#ffe1b4'], sis: ['#ffd8a6', 18, 60], hemi: ['#fff1d6', '#3e4a3a', 1.6], amb: 0.3,
  anahtar: ['#ffd49a', 3.2, [-4, 6, 6]], dolgu: ['#ffffff', 1.2],
  zemin: { doku: () => doku('z11', 256, tekrar(2), karo('#dfe3e8', '#cfd5dc', '#aab3bf')) },
  Kaide: ({ v }) => (
    <group>
      <Kt p={[0, 0.27, 0]} b={[1.5, 0.54, 1.5]} c="#15803d" ro={0.5} />
      <Kt p={[0, 0.56, 0]} b={[1.6, 0.08, 1.6]} {...ALTIN} />
      <Kt p={[0, 0.27, 0.76]} b={[0.9, 0.12, 0.02]} {...ALTIN} g={false} />
      <Halka v={v} rr={1.4} ei={0.8} />
    </group>
  ),
  Dekor: ({ k, t, v }) => (
    <group>
      {Array.from({ length: 7 }, (_, i) => (
        <Bina key={i} p={[-9 + i * 3 + r(`bx${k}${i}`) * 1.2, 0, -14 - r(`bz${k}${i}`) * 8]} b={[2 + r(`bw${k}${i}`) * 1.2, 5 + r(`bh${k}${i}`) * 10, 2]} />
      ))}
      <Kt p={[0, 0.5, -6]} b={[ARALIK, 1.0, 0.2]} c="#e2e8f0" op={0.45} g={false} />
      <Kt p={[0, 1.02, -6]} b={[ARALIK, 0.06, 0.25]} c="#94a3b8" g={false} />
      {[-3.4, 3.6].map((x, i) => (
        <group key={x} position={[x, 0, -2.6]}>
          {Array.from({ length: 4 + i * 2 }, (_, j) => <Sl key={j} p={[0, 0.05 + j * 0.1, 0]} rr={0.3} h={0.09} n={12} {...ALTIN} />)}
        </group>
      ))}
      {[-5.2, 5.4].map((x) => (
        <group key={'s' + x} position={[x, 0, -3.8]}>
          <Sl p={[0, 0.35, 0]} rr={[0.35, 0.28]} h={0.7} n={8} c="#f8fafc" />
          <Kr p={[0, 1.2, 0]} rr={0.6} c="#22c55e" /><Kr p={[0.3, 1.6, 0.1]} rr={0.4} c="#16a34a" />
        </group>
      ))}
      <group position={[k % 2 ? 4.5 : -4.5, 1.5, -8]} scale={2.2}>{React.createElement(NESNE['grafik-yukari'], { t, v })}</group>
    </group>
  ),
}

// ════════════════ 12 · Uzay ve Bilim — "Yüzen asteroit adaları" (derin uzay mavisi + mor) ════════════════
const k12: Dunya = {
  ad: 'uzay',
  gok: ['#0a0b25', '#2c1d63', '#0b0b26'], sis: ['#1c1548', 20, 70], hemi: ['#c2b5ff', '#2c1d63', 1.6], amb: 0.35,
  anahtar: ['#fff2e0', 3.4, [5, 6, 5]], dolgu: ['#c7d2fe', 1.5],
  yildiz: true,
  Kaide: ({ v }) => (
    <group>
      <Dd p={[0, -0.35, 0]} rr={1.25} s={[1.05, 0.62, 1.05]} c="#6d6488" ro={0.95} />
      <Sl p={[0, 0.45, 0]} rr={[1.05, 1.2]} h={0.3} n={7} c="#8c83a8" ro={0.95} />
      <Sl p={[0, 0.59, 0]} rr={1.0} h={0.02} n={7} c="#a59cc2" />
      <Kn p={[0.2, -1.05, 0.1]} r={[PI, 0, 0]} rr={0.6} h={0.9} n={6} c="#5b5374" />
      <Halka v={v} rr={1.45} y={0.62} ei={1.4} />
    </group>
  ),
  Dekor: ({ k, t }) => (
    <group>
      {Array.from({ length: 7 }, (_, i) => (
        <Dd key={i} p={[(i % 2 ? 1 : -1) * (2.8 + r(`sx${k}${i}`) * 4), -0.5 + r(`sy${k}${i}`) * 4.5 + Math.sin(t * 0.6 + i) * 0.2, -2 - r(`sz${k}${i}`) * 9]}
          r={[t * 0.2 + i, t * 0.15 + i * 2, 0]} rr={0.25 + r(`sr${k}${i}`) * 0.55} c={i % 2 ? '#7c7396' : '#5e5678'} ro={0.95} />
      ))}
      <group position={[Math.cos(t * 0.4 + k) * 3.2, 2.6, -2.5 + Math.sin(t * 0.4 + k) * 1.5]} scale={0.6}>{React.createElement(NESNE.uydu, { t, v: '#fff' })}</group>
      <Hale p={[-4, 2, -9]} c="#a78bfa" s={9} o={0.18} /><Hale p={[5, 4, -12]} c="#60a5fa" s={11} o={0.16} />
    </group>
  ),
  Uzak: ({ t }) => (
    <group>
      <group position={[-16, 10, -44]} rotation={[0.4, t * 0.05, 0.35]} scale={9}>
        <Kr rr={0.55} d={2} c="#f59e0b" ro={0.7} g={false} />
        <Tr r={[PI / 2, 0, 0]} rr={0.95} t={0.14} n={2} k={40} s={[1, 1, 0.1]} c="#e9d5ff" e="#a855f7" ei={0.4} g={false} />
      </group>
      <group position={[22, 18, -50]}><Kr rr={2} d={1} c="#fff7e0" ei={2} g={false} /><Hale c="#ffe7b0" s={20} o={0.6} sis={false} /></group>
      <Hale p={[6, -4, -45]} c="#7c3aed" s={40} o={0.22} sis={false} />
      <Hale p={[-20, 0, -50]} c="#2563eb" s={45} o={0.2} sis={false} />
    </group>
  ),
}

// ════════════════ 19 · Anadolu Rivayetleri — "Peri bacaları, alacakaranlık" (koyu camgöbeği + sıcak altın) ════════════════
const PeriBacasi: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={s}>
    <Kn p={[0, 1.4, 0]} rr={0.75} h={2.8} n={8} c="#e2c19a" ro={0.95} />
    <Sl p={[0, 2.75, 0]} rr={0.2} h={0.3} n={6} c="#d9b48c" />
    <Kn p={[0, 3.1, 0]} rr={0.55} h={0.6} n={7} c="#8a6748" />
    <Kt p={[0.1, 1.2, 0.6]} b={[0.22, 0.32, 0.1]} c="#3a2a1e" g={false} />
  </group>
)
const Kavak: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={s}>
    <Sl p={[0, 0.3, 0]} rr={0.07} h={0.6} n={5} c="#6b4a2b" />
    <Kr p={[0, 1.9, 0]} rr={0.5} s={[0.7, 3.0, 0.7]} c="#5f8f3e" ro={0.9} />
  </group>
)
const k19: Dunya = {
  ad: 'anadolu',
  gok: ['#0e3f4f', '#eda66b', '#f3be8a'], sis: ['#dca57b', 16, 50], hemi: ['#ffe0b8', '#3d3a2a', 1.55], amb: 0.3,
  anahtar: ['#ffca8a', 3.0, [-5, 5, 5]], dolgu: ['#ffeedd', 1.3],
  zemin: { doku: () => doku('z19', 256, tekrar(3), benekli('#bf9566', ['#a97f52', '#cfa877', '#8f9a5a'], 1100, 3)) },
  Kaide: ({ v }) => (
    <group>
      <Sl p={[0, 0.3, 0]} rr={[0.95, 1.08]} h={0.6} n={8} c="#d2bc9c" ro={0.95} />
      <Sl p={[0, 0.3, 0]} rr={[1.0, 1.04]} h={0.16} n={8} c="#b91c1c" />
      <Sl p={[0, 0.3, 0]} rr={[1.01, 1.05]} h={0.05} n={8} c="#0f766e" />
      <Halka v={v} rr={1.45} ei={0.7} />
    </group>
  ),
  Dekor: ({ k, t }) => {
    const kilim = doku('kilim', 128, [1, 1], kilimDoku)
    return (
      <group>
        <PeriBacasi p={[-5, 0, -6]} s={1.4} /><PeriBacasi p={[-2.6, 0, -10]} s={1.9} /><PeriBacasi p={[4.6, 0, -7]} s={1.6} /><PeriBacasi p={[2, 0, -13]} s={2.2} />
        {[-12, 0, 13].map((x, i) => <group key={x} position={[x + (k % 2) * 3, 0, -26]}>
          <Kn p={[0, 3.5, 0]} rr={6} h={7} n={6} c="#6f7f82" /><Kn p={[0, 6.2, 0]} rr={1.8} h={1.6} n={6} c="#f3f4f6" />
          <Kn p={[5 - i, 2.2, 2]} rr={4} h={4.4} n={5} c="#5f6f70" />
        </group>)}
        <Kavak p={[6.4, 0, -3.5]} s={1.2} /><Kavak p={[-6.6, 0, -3]} s={1.4} /><Kavak p={[7.5, 0, -9]} s={1.6} />
        <group position={[-3.6, 0, -3.2]}>
          <Sl p={[-0.9, 1.1, 0]} rr={0.05} h={2.2} c="#6b4a2b" /><Sl p={[0.9, 1.1, 0]} rr={0.05} h={2.2} c="#6b4a2b" />
          <Sl p={[0, 2.1, 0]} r={[0, 0, PI / 2]} rr={0.04} h={1.9} c="#6b4a2b" />
          <mesh position={[0, 1.35, 0]} rotation={[0, 0, Math.sin(t * 1.2) * 0.02]} castShadow>
            <boxGeometry args={[1.6, 1.4, 0.03]} />
            <meshStandardMaterial map={kilim} roughness={0.95} flatShading />
          </mesh>
        </group>
        {Array.from({ length: 5 }, (_, i) => <Kt key={i} p={[-2 + i, 0.12, -2.2 - (i % 2) * 0.4]} r={[0, i, 0]} b={[0.4, 0.24, 0.3]} c="#9c8a74" />)}
      </group>
    )
  },
}

// ════════════════ 20 · Bölüm Hikâyeleri — Stil3D'nin dünyası (yağmurlu gece, sıcak masa lambası) ════════════════
const k20: Dunya = {
  ad: 'gece-odasi',
  gok: ['#0a1020', '#18223d', '#0a1020'], sis: ['#18223d', 11, 30], hemi: ['#8ea2d6', '#4a3020', 1.6], amb: 0.35,
  anahtar: ['#ffd9a8', 2.8, [3, 7, 5]], dolgu: ['#c8d4ff', 1.4],
  zemin: { doku: () => doku('z20', 256, tekrar(3.2), tahta(['#7a5434', '#6a482c', '#80593a', '#6d4a2e'], '#3e2a1a')) },
  Kaide: ({ v }) => (
    <group>
      <Kt p={[0, 0.55, 0]} b={[1.8, 0.1, 1.3]} c="#7b4f2c" ro={0.6} />
      {[[-0.8, -0.55], [0.8, -0.55], [-0.8, 0.55], [0.8, 0.55]].map(([x, z], i) => <Kt key={i} p={[x, 0.25, z]} b={[0.1, 0.5, 0.1]} c="#4a2f1b" />)}
      <Halka v={v} rr={1.35} ei={0.6} />
    </group>
  ),
  Dekor: ({ k, t }) => (
    <group>
      <Kt p={[0, 3.5, -6]} b={[ARALIK + 0.02, 7, 0.2]} c="#34496e" g={false} />
      <Kt p={[0, 0.6, -5.85]} b={[ARALIK, 1.2, 0.12]} c="#3a281c" g={false} />
      <group position={[k % 2 ? 2 : -2, 3.4, -5.86]}>
        <mesh><planeGeometry args={[2.2, 2.4]} /><meshStandardMaterial color="#10223d" emissive="#2f5a90" emissiveIntensity={0.7} /></mesh>
        {Array.from({ length: 7 }, (_, i) => {
          const g = 0.2 + r(`bg${i}${k}`) * 0.14, y = 0.4 + r(`by${i}${k}`) * 0.8
          return <group key={i}><Kt p={[-0.95 + i * 0.32, -1.2 + y / 2, 0.01]} b={[g, y, 0.01]} c="#0a1426" g={false} />
            {r(`bi${i}${k}`) > 0.35 && <Kt p={[-0.95 + i * 0.32, -1.2 + y * 0.7, 0.02]} b={[0.05, 0.06, 0.01]} c="#ffd27a" ei={1.6} g={false} />}</group>
        })}
        {Array.from({ length: 24 }, (_, i) => {
          const x = -1.05 + r(`dx${i}`) * 2.1, hz = 0.08 + r(`dh${i}`) * 0.05
          const y = 1.2 - ((r(`dy${i}`) * 2.4 + t * 30 * hz) % 2.4)
          return <Kt key={'d' + i} p={[x, y, 0.03]} b={[0.01, 0.18, 0.005]} c="#9cc3ff" ei={0.9} g={false} />
        })}
        <Kt p={[0, 1.25, 0.05]} b={[2.4, 0.12, 0.12]} c="#4a3122" /><Kt p={[0, -1.25, 0.08]} b={[2.5, 0.14, 0.24]} c="#4a3122" />
        <Kt p={[-1.15, 0, 0.05]} b={[0.12, 2.5, 0.12]} c="#4a3122" /><Kt p={[1.15, 0, 0.05]} b={[0.12, 2.5, 0.12]} c="#4a3122" />
        <Kt p={[0, 0, 0.05]} b={[0.06, 2.4, 0.07]} c="#4a3122" />
      </group>
      <group position={[k % 2 ? -3.4 : 3.4, 0, -4.6]}>
        <Kt p={[0, 1.6, 0]} b={[1.6, 3.2, 0.6]} c="#4a2f1b" />
        {[0.5, 1.3, 2.1, 2.9].map((y) => <Kt key={y} p={[0, y, 0.05]} b={[1.45, 0.05, 0.55]} c="#5c3a22" />)}
        {Array.from({ length: 10 }, (_, i) => <Kt key={'k' + i} p={[-0.6 + (i % 5) * 0.28, 0.75 + Math.floor(i / 5) * 0.8, 0.08]} b={[0.18, 0.42, 0.4]}
          c={['#b91c1c', '#1d4ed8', '#15803d', '#a16207', '#7c3aed'][i % 5]} />)}
      </group>
      <group position={[k % 2 ? 4.2 : -4.2, 0, -2.6]}>
        <Sl p={[0, 1.3, 0]} rr={0.04} h={2.6} c="#2b2b2b" />
        <mesh position={[0, 2.6, 0.1]} rotation={[0.5, 0, 0]}><coneGeometry args={[0.35, 0.4, 7, 1, true]} /><Mat c="#e11d48" cift ro={0.5} /></mesh>
        <Kr p={[0, 2.5, 0.2]} rr={0.1} d={0} c="#fff3c4" ei={3} g={false} />
        <Hale p={[0, 2.4, 0.3]} c="#ffb867" s={3.2} o={0.6} />
      </group>
    </group>
  ),
}

// ════════════════ varsayılan: aydınlık stüdyo ════════════════
const kVars: Dunya = {
  ad: 'studyo',
  gok: ['#6b7fa8', '#dfe6f2', '#dfe6f2'], sis: ['#dfe6f2', 14, 40], hemi: ['#ffffff', '#8b95a8', 1.7], amb: 0.35,
  anahtar: ['#ffffff', 3.0, [4, 8, 6]], dolgu: ['#ffffff', 1.2],
  zemin: { doku: () => doku('zv', 256, tekrar(2.5), karo('#eef1f6', '#e1e6ee', '#cbd3df')) },
  Kaide: ({ v }) => (
    <group>
      <Sl p={[0, 0.27, 0]} rr={1.0} h={0.54} n={14} c="#f8fafc" ro={0.5} />
      <Sl p={[0, 0.56, 0]} rr={1.04} h={0.06} n={14} c={v} />
      <Halka v={v} rr={1.4} ei={0.8} />
    </group>
  ),
  Dekor: ({ k, t }) => (
    <group>
      <Kt p={[0, 4, -7]} b={[ARALIK + 0.02, 8, 0.2]} c="#e5e9f0" g={false} />
      {Array.from({ length: 4 }, (_, i) => <Ok key={i} p={[(i % 2 ? 1 : -1) * (3.5 + i), 2 + i * 0.6 + Math.sin(t + i) * 0.2, -4 - i]} rr={0.3} r={[t * 0.4, t * 0.6 + i, 0]} c={['#60a5fa', '#f472b6', '#facc15', '#34d399'][(i + k) % 4]} ei={0.3} />)}
    </group>
  ),
}

const DUNYALAR: Record<string, Dunya> = { '06': k06, '07': k07, '08': k08, '09': k09, '10': k10, '11': k11, '12': k12, '13': k13, '19': k19, '20': k20 }
const AD_KOD: Record<string, string> = {
  'Bunu Biliyor muydun?': '06', 'Tarihte Bugün': '07', 'Yapay Zekâ Gündemi': '08', 'Gece Hikâyeleri': '09', 'İtiraf Odası': '10',
  'Para ve Girişim': '11', 'Uzay ve Bilim': '12', 'Osmanlı Hikâyeleri': '13', 'Anadolu Rivayetleri': '19', 'Bölüm Hikâyeleri': '20',
}
/** dünya seçimi: açık ayar (dunya) > video kimliğinin kanal kodu (13-261210-1) > kanal adı > görsel anahtarı > stüdyo */
export function dunyaSec(p: { id: string; kanal: string; gorsel?: string; dunya?: string }): Dunya {
  const aday = [p.dunya, p.id.match(/^(\d\d)-/)?.[1], AD_KOD[p.kanal], p.gorsel?.slice(0, 2)]
  for (const k of aday) if (k && DUNYALAR[k]) return DUNYALAR[k]
  return kVars
}
export const DUNYA_KODLARI = Object.keys(DUNYALAR)

// gök + yıldız + uzak nesneler: kameraya yapışık
export const Arka: React.FC<{ d: Dunya; kam: V3; t: number }> = ({ d, kam, t }) => (
  <>
    <Gok p={kam} renkler={d.gok} />
    {d.yildiz && <Yildizlar p={kam} n={d.ad === 'uzay' ? 900 : 420} ust={d.ad === 'uzay' ? -1 : 0.08} boy={d.ad === 'uzay' ? 2.4 : 1.8} />}
    {d.Uzak && <group position={kam}><d.Uzak t={t} /></group>}
  </>
)
export { Kb }
