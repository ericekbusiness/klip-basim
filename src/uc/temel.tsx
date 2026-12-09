// 3D Low-Poly motoru (10 Ara 2026, ekip: "yeni animasyon modeliyle kaliteli videolar") — temel parçalar.
// Her şey three.js'in kendi geometrileriyle kodda kurulur: indirilen model, doku dosyası, ücretli araç YOK.
// Kural (Stil3D'den öğrenilen): metal düşük (env map yok → metal siyah görünür), flatShading, az gölge düşüren.
import React from 'react'
import * as THREE from 'three'
import { spring } from 'remotion'

export type V3 = [number, number, number]
export const FPS = 30

// ── zaman yardımcıları ──
export const kl = (x: number) => Math.max(0, Math.min(1, x))
export const lin = (t: number, a: number, b: number) => kl((t - a) / (b - a))
export const icDis = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)
export const yumus = (x: number) => -(Math.cos(Math.PI * kl(x)) - 1) / 2
export const cik = (x: number) => 1 - Math.pow(1 - kl(x), 3)
/** t saniyesinde d'de başlayan yaylı giriş (0 → ~1, hafif taşma) */
export const yay = (t: number, d = 0, sert = false) =>
  t < d ? 0 : spring({ frame: Math.round((t - d) * FPS), fps: FPS,
    config: sert ? { damping: 9, stiffness: 240, mass: 0.6 } : { damping: 12, stiffness: 170, mass: 0.7 } })
export const karis = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]

// gölge düşürme bağlamı: HUD'daki (kameraya yapışık) nesneler sahneye gölge düşürmesin
export const GolgeCtx = React.createContext(true)
// [düşür, al]: bağlam kapalıysa (HUD) ne gölge düşürür ne alır
const useGolge = (g?: boolean): [boolean, boolean] => {
  const ctx = React.useContext(GolgeCtx)
  return [ctx && (g ?? true), ctx]
}

// ── malzeme ──
export type Yuzey = {
  c: string; e?: string; ei?: number; mt?: number; ro?: number; op?: number; cift?: boolean
}
export const Mat: React.FC<Yuzey> = ({ c, e, ei, mt, ro, op, cift }) => (
  <meshStandardMaterial color={c} flatShading roughness={ro ?? 0.78} metalness={mt ?? 0}
    emissive={e ?? (ei ? c : '#000000')} emissiveIntensity={ei ?? 0}
    transparent={op !== undefined && op < 1} opacity={op ?? 1} depthWrite={op === undefined || op >= 0.6}
    side={cift ? THREE.DoubleSide : THREE.FrontSide} />
)
// hazır yüzeyler (metal az: env map olmadan metal kararır)
export const ALTIN: Yuzey = { c: '#f6bd34', mt: 0.18, ro: 0.36, e: '#8a5200', ei: 0.32 }
export const GUMUS: Yuzey = { c: '#d5dde8', mt: 0.12, ro: 0.38, e: '#334155', ei: 0.15 }
export const KOYU = '#3d4657'   // "siyah" yerine (gerçek siyah düz leke gibi durur)

type Yer = { p?: V3; r?: V3; s?: V3 | number; g?: boolean }
type Ag<T> = Yer & Yuzey & T

/** kutu */
export const Kt: React.FC<Ag<{ b: V3 }>> = ({ p, r, s, g, b, ...m }) => {
  const [golge, al] = useGolge(g)
  return (
    <mesh position={p} rotation={r} scale={s} castShadow={golge} receiveShadow={al}>
      <boxGeometry args={b} /><Mat {...m} />
    </mesh>
  )
}
/** silindir (rr = yarıçap ya da [üst, alt]); n = kenar sayısı */
export const Sl: React.FC<Ag<{ rr: number | [number, number]; h: number; n?: number; acik?: boolean }>> = ({ p, r, s, g, rr, h, n = 10, acik, ...m }) => {
  const [golge, al] = useGolge(g)
  const [a, b] = typeof rr === 'number' ? [rr, rr] : rr
  return (
    <mesh position={p} rotation={r} scale={s} castShadow={golge} receiveShadow={al}>
      <cylinderGeometry args={[a, b, h, n, 1, acik]} /><Mat {...m} cift={acik || m.cift} />
    </mesh>
  )
}
/** koni */
export const Kn: React.FC<Ag<{ rr: number; h: number; n?: number }>> = ({ p, r, s, g, rr, h, n = 8, ...m }) => {
  const [golge, al] = useGolge(g)
  return (
    <mesh position={p} rotation={r} scale={s} castShadow={golge} receiveShadow={al}>
      <coneGeometry args={[rr, h, n]} /><Mat {...m} />
    </mesh>
  )
}
/** az poligonlu küre (ikosahedron; d=1 → 80 yüz) */
export const Kr: React.FC<Ag<{ rr: number; d?: number }>> = ({ p, r, s, g, rr, d = 1, ...m }) => {
  const [golge, al] = useGolge(g)
  return (
    <mesh position={p} rotation={r} scale={s} castShadow={golge} receiveShadow={al}>
      <icosahedronGeometry args={[rr, d]} /><Mat {...m} />
    </mesh>
  )
}
/** yarım küre / kubbe (w×h kenar) */
export const Kb: React.FC<Ag<{ rr: number; w?: number; hh?: number; yarim?: boolean }>> = ({ p, r, s, g, rr, w = 10, hh = 5, yarim = true, ...m }) => {
  const [golge, al] = useGolge(g)
  return (
    <mesh position={p} rotation={r} scale={s} castShadow={golge} receiveShadow={al}>
      <sphereGeometry args={[rr, w, hh, 0, Math.PI * 2, 0, yarim ? Math.PI / 2 : Math.PI]} /><Mat {...m} />
    </mesh>
  )
}
/** simit (XY düzleminde, kameraya bakar); n = boru kenarı, k = çevre kenarı */
export const Tr: React.FC<Ag<{ rr: number; t: number; n?: number; k?: number; arc?: number }>> = ({ p, r, s, g, rr, t, n = 6, k = 14, arc, ...m }) => {
  const [golge, al] = useGolge(g)
  return (
    <mesh position={p} rotation={r} scale={s} castShadow={golge} receiveShadow={al}>
      <torusGeometry args={[rr, t, n, k, arc ?? Math.PI * 2]} /><Mat {...m} />
    </mesh>
  )
}
/** sekizyüzlü (kristal, parıltı) */
export const Ok: React.FC<Ag<{ rr: number }>> = ({ p, r, s, g, rr, ...m }) => {
  const [golge, al] = useGolge(g)
  return (
    <mesh position={p} rotation={r} scale={s} castShadow={golge} receiveShadow={al}>
      <octahedronGeometry args={[rr, 0]} /><Mat {...m} />
    </mesh>
  )
}
/** onikiyüzlü (kaya) */
export const Dd: React.FC<Ag<{ rr: number }>> = ({ p, r, s, g, rr, ...m }) => {
  const [golge, al] = useGolge(g)
  return (
    <mesh position={p} rotation={r} scale={s} castShadow={golge} receiveShadow={al}>
      <dodecahedronGeometry args={[rr, 0]} /><Mat {...m} />
    </mesh>
  )
}
/** hazır geometri (önbellekten) */
export const Gm: React.FC<Ag<{ geo: THREE.BufferGeometry }>> = ({ p, r, s, g, geo, ...m }) => {
  const [golge, al] = useGolge(g)
  return (
    <mesh position={p} rotation={r} scale={s} geometry={geo} castShadow={golge} receiveShadow={al}><Mat {...m} /></mesh>
  )
}

// ── geometri önbelleği (şekilden çekilmiş geometriler her karede yeniden kurulmasın) ──
const ONBELLEK = new Map<string, THREE.BufferGeometry>()
export function geo(ad: string, yap: () => THREE.BufferGeometry): THREE.BufferGeometry {
  let g = ONBELLEK.get(ad)
  if (!g) { g = yap(); ONBELLEK.set(ad, g) }
  return g
}
/** 2B şekli kalınlaştır (ortalanmış) */
export function cek(ad: string, sekil: () => THREE.Shape, derin: number, pah = 0.03): THREE.BufferGeometry {
  return geo(ad, () => {
    const g = new THREE.ExtrudeGeometry(sekil(), { depth: derin, bevelEnabled: pah > 0, bevelThickness: pah, bevelSize: pah,
      bevelSegments: 1, curveSegments: 7 })
    g.center()
    return g
  })
}
export function cokgen(noktalar: [number, number][]): THREE.Shape {
  const s = new THREE.Shape()
  noktalar.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)))
  s.closePath()
  return s
}
/** dönel profil (damla, bardak): [yarıçap, y] noktaları */
export function dondur(ad: string, profil: [number, number][], n = 9): THREE.BufferGeometry {
  return geo(ad, () => new THREE.LatheGeometry(profil.map(([x, y]) => new THREE.Vector2(x, y)), n))
}

// ── ışıma halesi (kanvasla çizilmiş yumuşak daire; toplamalı karışım) ──
let haleDoku: THREE.Texture | null = null
function haleTex() {
  if (!haleDoku) {
    const c = document.createElement('canvas')
    c.width = c.height = 128
    const x = c.getContext('2d')!
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64)
    g.addColorStop(0, 'rgba(255,255,255,1)')
    g.addColorStop(0.22, 'rgba(255,255,255,0.6)')
    g.addColorStop(0.55, 'rgba(255,255,255,0.16)')
    g.addColorStop(1, 'rgba(255,255,255,0)')
    x.fillStyle = g
    x.fillRect(0, 0, 128, 128)
    haleDoku = new THREE.CanvasTexture(c)
    haleDoku.colorSpace = THREE.SRGBColorSpace
  }
  return haleDoku
}
export const Hale: React.FC<{ p?: V3; c: string; s: number; o?: number; sis?: boolean }> = ({ p, c, s, o = 0.7, sis = true }) => (
  <sprite position={p} scale={[s, s, 1]}>
    <spriteMaterial map={haleTex()} color={c} transparent opacity={o} depthWrite={false} blending={THREE.AdditiveBlending}
      toneMapped={false} fog={sis} />
  </sprite>
)

// ── kanvas dokusu (zemin desenleri; bir kez çizilir) ──
const DOKULAR = new Map<string, THREE.CanvasTexture>()
export function doku(ad: string, boy: number, tekrar: [number, number], ciz: (x: CanvasRenderingContext2D, n: number) => void) {
  let t = DOKULAR.get(ad)
  if (!t) {
    const c = document.createElement('canvas')
    c.width = c.height = boy
    ciz(c.getContext('2d')!, boy)
    t = new THREE.CanvasTexture(c)
    t.colorSpace = THREE.SRGBColorSpace
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.repeat.set(tekrar[0], tekrar[1])
    t.anisotropy = 4
    DOKULAR.set(ad, t)
  }
  return t
}

// ── gökyüzü: kameraya yapışık, köşe renkli küre (sis görmez) ──
const GOKLER = new Map<string, THREE.BufferGeometry>()
function gokGeo(ust: string, ufuk: string, alt: string) {
  const k = ust + ufuk + alt
  let g = GOKLER.get(k)
  if (!g) {
    g = new THREE.SphereGeometry(70, 24, 16)
    const poz = g.getAttribute('position')
    const renk: number[] = []
    const cu = new THREE.Color(ust), cf = new THREE.Color(ufuk), ca = new THREE.Color(alt), c = new THREE.Color()
    for (let i = 0; i < poz.count; i++) {
      const y = poz.getY(i) / 70
      if (y >= 0) c.copy(cf).lerp(cu, Math.pow(y, 0.55))
      else c.copy(cf).lerp(ca, Math.min(1, -y * 3))
      renk.push(c.r, c.g, c.b)
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(renk, 3))
    GOKLER.set(k, g)
  }
  return g
}
export const Gok: React.FC<{ p: V3; renkler: [string, string, string] }> = ({ p, renkler }) => (
  <mesh position={p} geometry={gokGeo(...renkler)} renderOrder={-10}>
    <meshBasicMaterial vertexColors side={THREE.BackSide} fog={false} depthWrite={false} toneMapped={false} />
  </mesh>
)

// ── yıldız tozu (tek çizim çağrısı) ──
const YILDIZ_GEO = new Map<string, THREE.BufferGeometry>()
export const Yildizlar: React.FC<{ p: V3; n?: number; boy?: number; renk?: string; ust?: number }> = ({ p, n = 600, boy = 2.2, renk = '#ffffff', ust = -0.1 }) => {
  const k = `${n}-${ust}`
  let g = YILDIZ_GEO.get(k)
  if (!g) {
    g = new THREE.BufferGeometry()
    const a: number[] = []
    let s = 7
    const r = () => ((s = (s * 16807) % 2147483647) / 2147483647)
    for (let i = 0; i < n; i++) {
      const u = r() * 2 - 1, th = r() * Math.PI * 2
      const y = ust + (1 - ust) * r()
      const q = Math.sqrt(1 - y * y)
      void u
      a.push(Math.cos(th) * q * 60, y * 60, Math.sin(th) * q * 60)
    }
    g.setAttribute('position', new THREE.Float32BufferAttribute(a, 3))
    YILDIZ_GEO.set(k, g)
  }
  return (
    <points position={p} geometry={g} renderOrder={-9}>
      <pointsMaterial color={renk} size={boy} sizeAttenuation={false} fog={false} toneMapped={false} transparent opacity={0.9} depthWrite={false} />
    </points>
  )
}
