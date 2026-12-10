// 3D sahne motoru: senaryonun sahneleri (hat) → x ekseninde dizili istasyonlar; kamera konuşmaya bağlı uçar.
// Kamera her karede saf fonksiyondan hesaplanır (kameraPoz) → parça parça basımda (--frames) kareler birebir aynı.
// Görüntü kaydırma (setViewOffset): ana nesne ekranın 300-1300 px bandında kalsın (üstte kanca, altta altyazı).
import React from 'react'
import * as THREE from 'three'
import { useThree } from '@react-three/fiber'
import type { HatSahne } from '../hat'
import type { Belirme } from '../ikon'
import { Arka, ARALIK, Dunya, KAIDE_Y, Zemin } from './dunyalar'
import { Nesne } from './nesneler'
import { GolgeCtx, Hale, Kr, Ok, Tr, V3, cik, icDis, karis, kl, lin, yay, yumus } from './temel'

export const FOV = 50
const TAN = Math.tan(((FOV / 2) * Math.PI) / 180)
const W = 1080, H = 1920
export type A = (k: string, yedek?: number) => number
export type Zaman = { tv: number; t: number; baslar: number[]; sure: number; a: (i: number) => A }
type Poz = { p: V3; h: V3; off: number }

// sahne türüne göre: ana nesnenin ekrandaki dikey yeri (px) → görüntü kaydırma = 960 - y
const EKRAN_Y: Record<string, number> = { ikon: 770, damga: 760, soru: 770, sayi: 990, liste: 1020, karsi: 820 }
export const nesneY = (tur: string) => EKRAN_Y[tur] ?? 770
const ODAK_Y = KAIDE_Y + 0.85
export const LISTE_ARA = 2.5
export const KARSI_X = 0.9
export const KARSI_DX = 275   // karşılaştırma nesnelerinin ekrandaki yatay uzaklığı (px, ortadan) — KARSI_X ve karsi kamera uzaklığıyla birlikte değişir

// kamera hareket çeşitleri (sahne sırasına göre döner): açı a (rad), uzaklık r, odağa göre yükseklik y
const CESIT = [
  { a0: -0.38, a1: 0.1, r0: 6.3, r1: 5.1, y0: 1.1, y1: 0.55 },
  { a0: 0.42, a1: -0.08, r0: 5.7, r1: 5.3, y0: 0.35, y1: 0.95 },
  { a0: 0.06, a1: -0.3, r0: 6.6, r1: 5.0, y0: 2.0, y1: 0.6 },
  { a0: -0.12, a1: 0.36, r0: 5.1, r1: 5.8, y0: 0.7, y1: 1.15 },
]

export function listeX(n: number, j: number) { return (j - (n - 1) / 2) * LISTE_ARA }
export function listeZamanlari(s: HatSahne, a: A) {
  return (s.maddeler ?? []).slice(0, 3).map((x, j) => (x.kelime ? a(x.kelime, 0.3 + j * 1.6) : 0.3 + j * 1.6))
}
export const damgaZamani = (s: HatSahne, a: A) => (s.kelime ? a(s.kelime, 0.7) : 0.7)

function sahnePoz(s: HatSahne, i: number, lt: number, dur: number, a: A): Poz {
  const X = i * ARALIK
  const u = yumus(lt / Math.max(dur, 2.5))
  const off = 960 - nesneY(s.tur)
  const yer = (F: V3, ang: number, r: number, y: number): Poz => ({ p: [F[0] + Math.sin(ang) * r, F[1] + y, F[2] + Math.cos(ang) * r], h: F, off })
  // karsi: kaideler kenardan taşmasın (10 Ara: 6,1→5,7'de kaide ekran dışına çıkıyordu) — kamera geride, nesne biraz büyük
  if (s.tur === 'karsi') return yer([X, ODAK_Y - 0.2, 0], -0.06 + 0.12 * u, 6.9 - 0.3 * u, 0.6 - 0.2 * u)
  if (s.tur === 'liste') {
    const n = Math.min(3, s.maddeler?.length ?? 0) || 1
    const tz = listeZamanlari(s, a)
    let fx = listeX(n, 0)
    for (let j = 1; j < n; j++) fx += (listeX(n, j) - listeX(n, j - 1)) * icDis(lin(lt, tz[j] - 0.25, tz[j] + 0.55))
    return yer([X + fx, ODAK_Y - 0.15, 0], -0.12 + 0.24 * u, 5.6 - 0.3 * u, 0.7)
  }
  const c = CESIT[i % CESIT.length]
  const ang = c.a0 + (c.a1 - c.a0) * u
  let r = c.r0 + (c.r1 - c.r0) * u
  let y = c.y0 + (c.y1 - c.y0) * u
  if (s.tur === 'sayi') { r += 0.9; y += 0.2 }
  const P = yer([X, ODAK_Y, 0], ang, r, y)
  if (s.tur === 'damga') {
    const sars = lin(lt, damgaZamani(s, a), damgaZamani(s, a) + 0.4)
    if (sars > 0 && sars < 1) {
      const g = (1 - sars) * 0.09
      P.p = [P.p[0] + Math.sin(lt * 71) * g, P.p[1] + Math.sin(lt * 53 + 1) * g, P.p[2]]
    }
  }
  return P
}

/** karedeki kamera: giriş planı, sahne içi hareket, sahne geçişinde süzülüş */
export function kameraPoz(hat: HatSahne[], z: Zaman): Poz {
  const { tv, baslar } = z
  const n = hat.length
  const son = (i: number) => (i + 1 < n ? baslar[i + 1] : z.sure + 3)
  const poz = (i: number) => sahnePoz(hat[i], i, tv - baslar[i], son(i) - baslar[i], z.a(i))
  // geçiş penceresi: sahne başından 0,3 sn önce başlar, 0,7 sn sonra biter
  let i = 0
  for (let j = 1; j < n; j++) if (tv >= baslar[j] - 0.3) i = j
  let P = poz(i)
  if (i > 0) {
    const w = icDis(lin(tv, baslar[i] - 0.3, baslar[i] + 0.7))
    if (w < 1) {
      const Q = poz(i - 1)
      const kav = Math.sin(Math.PI * w)
      P = { p: karis(Q.p, P.p, w), h: karis(Q.h, P.h, w), off: Q.off + (P.off - Q.off) * w }
      P.p = [P.p[0], P.p[1] + kav * 1.3, P.p[2] + kav * 1.6]
    }
  } else {
    // açılış: geniş ve yüksek plandan içeri süzül
    const w = icDis(lin(tv, -0.25, 1.5))
    if (w < 1) {
      const F = P.h
      const G: V3 = [F[0] - 5.5, F[1] + 4.2, F[2] + 9.5]
      P = { ...P, p: karis(G, P.p, w), h: karis([F[0], F[1] + 0.6, F[2]], F, w) }
    }
  }
  return P
}
export function aktifSahne(baslar: number[], tv: number, n: number) {
  let i = 0
  for (let j = 1; j < baslar.length; j++) if (tv >= baslar[j]) i = j
  return Math.min(i, n - 1)
}

// ── kamera + ışık düzeni (her karede kameraPoz'dan) ──
const ISIK_HEDEF = new THREE.Object3D()
const ANAHTAR = new THREE.DirectionalLight('#ffffff', 3)
ANAHTAR.target = ISIK_HEDEF
ANAHTAR.castShadow = true
ANAHTAR.shadow.mapSize.set(1024, 1024)
ANAHTAR.shadow.bias = -0.0008
ANAHTAR.shadow.normalBias = 0.02
Object.assign(ANAHTAR.shadow.camera, { left: -5.5, right: 5.5, top: 5.5, bottom: -3, near: 0.5, far: 30 })
ANAHTAR.shadow.camera.updateProjectionMatrix()
const DOLGU = new THREE.PointLight('#ffffff', 1, 0, 1)

// ── kelimede beliren nesne (HUD): kameraya yapışık, altyazının altında ──
const HUD_D = 2.2
const pxBirim = (2 * HUD_D * TAN) / H     // 1 px'in HUD derinliğindeki dünya boyu
const Hud: React.FC<{ plan: Belirme[]; tv: number; t: number; off: number; y: number; v: string }> = ({ plan, tv, t, off, y, v }) => {
  const etkin = plan.filter((b) => tv >= b.s && tv < b.e + 0.3)
  if (!etkin.length) return null
  const yc = (1 - (2 * (y + off)) / H) * HUD_D * TAN
  // derinliği farklı parçalar aynı ekran noktasına düşsün diye y ve boy derinlikle ölçeklenir (paralaks yok)
  const DK = (HUD_D + 0.32) / HUD_D, NK = (HUD_D + 0.1) / HUD_D
  return (
    <GolgeCtx.Provider value={false}>
      {etkin.map((b) => {
        const giris = yay(tv, b.s, true)
        const cikis = cik(lin(tv, b.e, b.e + 0.25))
        const o = Math.max(0.001, giris * (1 - cikis))
        const yas = tv - b.s
        const R = 140 * pxBirim                 // kart yarıçapı (2B kartla aynı boy: 280 px)
        const nb = 0.145 * (1 + 0.05 * Math.sin(yas * 3))   // nesne ölçeği (1,7 birim → ~250 px)
        const isin = lin(yas, 0, 0.45)
        return (
          <group key={b.n} position={[0, Math.sin(yas * 2.4) * 6 * pxBirim, 0]} scale={1}>
          <group position={[0, yc * DK, -HUD_D - 0.32]} scale={o * DK} rotation={[0, 0, (b.n % 2 ? 1 : -1) * 0.06]}>
            <mesh renderOrder={5}>
              <circleGeometry args={[R, 40]} />
              <meshBasicMaterial color="#ffffff" toneMapped={false} transparent opacity={0.93} />
            </mesh>
            <mesh position={[0, 0, 0.002]} renderOrder={6}>
              <ringGeometry args={[R * 0.97, R * 1.1, 40]} />
              <meshBasicMaterial color={v} toneMapped={false} />
            </mesh>
            {isin < 1 && Array.from({ length: 8 }, (_, k) => {
              const a = (k * Math.PI) / 4 + 0.4, d = R * (1.15 + 0.5 * isin)
              return (
                <mesh key={k} position={[Math.cos(a) * d, Math.sin(a) * d, 0]} rotation={[0, 0, a]}>
                  <planeGeometry args={[R * 0.32, R * 0.06]} />
                  <meshBasicMaterial color="#ffffff" toneMapped={false} transparent opacity={0.9 * (1 - isin)} />
                </mesh>
              )
            })}
          </group>
          <group position={[0, yc * NK - 0.85 * nb * NK * o, -HUD_D - 0.1]} scale={nb * NK * o} rotation={[0.12, Math.sin(yas * 1.6) * 0.45, 0]}>
            <Nesne ad={b.ikon} t={t} v={v} />
          </group>
          </group>
        )
      })}
    </GolgeCtx.Provider>
  )
}

// ── istasyon: kaide(ler) + nesne(ler) + süs ──
const Kaideli: React.FC<{ d: Dunya; v: string; x: number; s?: number; ad?: string | null; giris: number; t: number; ek?: number }> =
  ({ d, v, x, s = 1, ad, giris, t, ek = 1 }) => {
    const o = Math.max(0.001, giris)
    return (
      <group position={[x, 0, 0]} scale={s}>
        <d.Kaide v={v} />
        {giris < 0.98 && (
          // nesne gelmeden kaide boş kalmasın: dönen küçük kanal renginde taş
          <group position={[0, KAIDE_Y + 0.55 + Math.sin(t * 2.2 + x) * 0.06, 0]} scale={Math.max(0.001, 1 - giris)}>
            <Ok rr={0.2} s={[1, 1.35, 1]} r={[0, t * 1.6 + x, 0]} c={v} ei={0.9} />
            <Hale c={v} s={1.3} o={0.45} />
          </group>
        )}
        <group position={[0, KAIDE_Y, 0]} scale={o * ek} visible={giris > 0.002} rotation={[0, Math.sin(t * 0.7 + x) * 0.22, 0]}>
          <Nesne ad={ad} t={t} v={v} />
        </group>
      </group>
    )
  }

const Istasyon: React.FC<{ i: number; s: HatSahne; lt: number; a: A; d: Dunya; v: string; t: number }> = ({ i, s, lt, a, d, v, t }) => {
  const bas = i === 0 ? 0.55 : 0.35     // nesne kamera yerine otururken belirir
  let icerik: React.ReactNode
  if (s.tur === 'karsi') {
    const sol = s.sol ?? { yazi: '' }, sag = s.sag ?? { yazi: '' }
    const pl = yay(lt, Math.max(bas, sol.kelime ? a(sol.kelime, 0.1) : 0.1))
    const pr = yay(lt, Math.max(bas + 0.2, sag.kelime ? a(sag.kelime, 1.6) : 1.6))
    icerik = (
      <>
        <Kaideli d={d} v={v} x={-KARSI_X} s={0.66} ad={sol.ikon} giris={pl} t={t} ek={1.38} />
        <Kaideli d={d} v={v} x={KARSI_X} s={0.66} ad={sag.ikon} giris={pr} t={t + 1.3} ek={1.38} />
        <group position={[0, 1.25, 0.2]} scale={Math.max(0.001, yay(lt, bas + 0.1, true))}>
          <Hale c={v} s={1.6} o={0.55} />
        </group>
      </>
    )
  } else if (s.tur === 'liste') {
    const m = (s.maddeler ?? []).slice(0, 3)
    const n = m.length || 1
    const tz = listeZamanlari(s, a)
    icerik = (
      <>
        {m.map((x, j) => {
          const aktif = lt >= tz[j] && (j === n - 1 || lt < tz[j + 1])
          return <Kaideli key={j} d={d} v={v} x={listeX(n, j)} s={0.82} ad={x.ikon} giris={yay(lt, Math.max(bas, tz[j]))} t={t + j} ek={aktif ? 1.08 : 0.94} />
        })}
      </>
    )
  } else {
    const ad = s.tur === 'soru' ? (s.ikon ?? null) : (s.ikon ?? 'ampul')
    const g = yay(lt, bas)
    let ek = 1
    let soku: React.ReactNode = null
    if (s.tur === 'damga') {
      const ts = damgaZamani(s, a)
      const b = lin(lt, ts, ts + 0.5)
      ek = 1 - 0.18 * Math.sin(Math.PI * kl(b * 2)) * (b < 0.5 ? 1 : 0)
      if (b > 0 && b < 1) soku = <Tr p={[0, 0.05, 0]} r={[Math.PI / 2, 0, 0]} rr={1.2 + 2.4 * cik(b)} t={0.06 * (1 - b)} n={3} k={36} c={v} ei={2} g={false} />
    }
    let sayac: React.ReactNode = null
    if (s.tur === 'sayi') {
      sayac = Array.from({ length: 12 }, (_, k) => {
        const a2 = (k / 12) * Math.PI * 2
        const p = yay(lt, 0.2 + k * 0.08, true)
        return <Ok key={k} p={[Math.sin(a2) * 1.75, 0.25 + Math.sin(t * 2 + k) * 0.06, Math.cos(a2) * 1.75]} rr={0.12} s={Math.max(0.001, p)} r={[0, t + k, 0]} c={k % 2 ? v : '#ffffff'} ei={0.6} />
      })
    }
    let yorunge: React.ReactNode = null
    if (s.tur === 'soru' && s.ikon) {
      yorunge = <group position={[0, 1.9, 0]} scale={yay(lt, bas + 0.3)}><Kr rr={0.07} d={0} c={v} ei={2} g={false} /><Hale c={v} s={1.2} o={0.6} /></group>
    }
    icerik = (
      <>
        <Kaideli d={d} v={v} x={0} s={s.tur === 'sayi' ? 0.92 : 1} ad={ad} giris={g} t={t} ek={ek * (s.tur === 'soru' && !s.ikon ? 1.15 : 1)} />
        {soku}{sayac}{yorunge}
      </>
    )
  }
  return (
    <group position={[i * ARALIK, 0, 0]}>
      <d.Dekor k={i} t={t} v={v} />
      {icerik}
    </group>
  )
}

/** ThreeCanvas'ın içi */
export const Sahne3D: React.FC<{ hat: HatSahne[]; z: Zaman; d: Dunya; v: string; plan: Belirme[]; ikonY: number }> = ({ hat, z, d, v, plan, ikonY }) => {
  const { camera } = useThree()
  const P = kameraPoz(hat, z)
  const cam = camera as THREE.PerspectiveCamera
  cam.position.set(P.p[0], P.p[1], P.p[2])
  cam.lookAt(P.h[0], P.h[1], P.h[2])
  cam.setViewOffset(W, H, 0, P.off, W, H)
  cam.updateMatrixWorld()
  // ışıklar: ana ışık odağı izler (gölge kamerası dar → keskin gölge), dolgu kameranın yanında
  const [ar, as, ay] = d.anahtar
  ISIK_HEDEF.position.set(P.h[0], 0.8, P.h[2])
  ISIK_HEDEF.updateMatrixWorld()
  ANAHTAR.position.set(P.h[0] + ay[0], ay[1], P.h[2] + ay[2])
  ANAHTAR.color.set(ar)
  ANAHTAR.intensity = as
  const sag = new THREE.Vector3(1, 0, 0).applyQuaternion(cam.quaternion)
  DOLGU.position.set(P.p[0] + sag.x * 1.2, P.p[1] + 1.4, P.p[2] + sag.z * 1.2)
  DOLGU.color.set(d.dolgu[0])
  DOLGU.intensity = d.dolgu[1] * 2.2

  const n = hat.length
  const ak = aktifSahne(z.baslar, z.tv + 0.3, n)
  const goster = [ak - 1, ak, ak + 1].filter((i) => i >= 0 && i < n)
  return (
    <>
      <color attach="background" args={[d.gok[1]]} />
      <fog attach="fog" args={[d.sis[0], d.sis[1], d.sis[2]]} />
      <hemisphereLight args={[d.hemi[0], d.hemi[1], d.hemi[2]]} />
      <ambientLight intensity={d.amb} />
      <primitive object={ISIK_HEDEF} />
      <primitive object={ANAHTAR} />
      <primitive object={DOLGU} />
      <Arka d={d} kam={P.p} t={z.t} />
      <Zemin d={d} />
      {goster.map((i) => (
        <Istasyon key={i} i={i} s={hat[i]} lt={z.tv - z.baslar[i]} a={z.a(i)} d={d} v={v} t={z.t} />
      ))}
      <group position={cam.position.toArray() as V3} quaternion={cam.quaternion.toArray() as [number, number, number, number]}>
        <Hud plan={plan} tv={z.tv} t={z.t} off={P.off} y={ikonY} v={v} />
      </group>
    </>
  )
}
