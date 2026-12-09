// 9 Ara (ekip): "3D low poly, HD-2D pixel çok güzel" — stil örneği 1/2: 3D LOW-POLY.
// Sahne: Bölüm Hikâyeleri · Bölüm 1 ilk 12 sn (babanın saat dükkânı, kilitli kasa, 15 mühürlü zarf).
// Her şey kodla kurulmuş üç boyutlu sahne; kamera kareye bağlı (useCurrentFrame), basım GitHub'da (--gl=swangle).
import React from 'react'
import { AbsoluteFill, Audio, Easing, interpolate, random, staticFile, useCurrentFrame } from 'remotion'
import { ThreeCanvas } from '@remotion/three'
import { useThree } from '@react-three/fiber'
import { Object3D } from 'three'
import { loadFont } from '@remotion/google-fonts/Montserrat'

const { fontFamily } = loadFont('normal', { weights: ['800', '900'], subsets: ['latin', 'latin-ext'] })

export const STIL_SURE = 378 // 12,6 sn
type V3 = [number, number, number]

// ---- kamera: anahtar kareler (kare, konum, bakış) ----
const KAMERA: [number, V3, V3][] = [
  [0, [-0.8, 3.2, 9.2], [0.2, 1.9, -2.6]],
  [120, [1.4, 1.8, 2.5], [2.7, 1.0, -2.0]],
  [148, [2.75, 1.2, 0.35], [2.75, 1.05, -1.7]],
  [222, [2.78, 1.1, -0.5], [2.75, 1.02, -1.7]],
  [258, [1.7, 1.65, 1.9], [2.5, 1.05, -1.9]],
  [378, [0.7, 2.0, 3.6], [2.1, 1.45, -1.3]],
]
const yumusak = Easing.inOut(Easing.cubic)
function kamera(f: number): [V3, V3] {
  let i = 0
  while (i < KAMERA.length - 2 && f > KAMERA[i + 1][0]) i++
  const [f0, p0, h0] = KAMERA[i]
  const [f1, p1, h1] = KAMERA[i + 1]
  const t = yumusak(Math.min(1, Math.max(0, (f - f0) / (f1 - f0))))
  const ara = (a: V3, b: V3): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
  return [ara(p0, p1), ara(h0, h1)]
}

const Kamera: React.FC = () => {
  const frame = useCurrentFrame()
  const { camera } = useThree()
  const [p, h] = kamera(frame)
  // kasa kapısı açılırken küçük sarsıntı
  const s = frame > 226 && frame < 236 ? Math.sin(frame * 2.3) * 0.015 : 0
  camera.position.set(p[0] + s, p[1] + s, p[2])
  camera.lookAt(h[0], h[1], h[2])
  return null
}

// ---- küçük yardımcılar ----
const Kutu: React.FC<{ p: V3; s: V3; c: string; r?: V3; e?: string; ei?: number; m?: number; ro?: number; golge?: boolean }> = ({ p, s, c, r, e, ei, m, ro, golge = true }) => (
  <mesh position={p} rotation={r} castShadow={golge} receiveShadow>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} flatShading roughness={ro ?? 0.85} metalness={m ?? 0} emissive={e ?? '#000000'} emissiveIntensity={ei ?? 0} />
  </mesh>
)
const Silindir: React.FC<{ p: V3; r: number; h: number; c: string; seg?: number; rot?: V3; e?: string; ei?: number; m?: number }> = ({ p, r, h, c, seg = 8, rot, e, ei, m }) => (
  <mesh position={p} rotation={rot} castShadow receiveShadow>
    <cylinderGeometry args={[r, r, h, seg]} />
    <meshStandardMaterial color={c} flatShading roughness={0.6} metalness={m ?? 0} emissive={e ?? '#000000'} emissiveIntensity={ei ?? 0} />
  </mesh>
)

// ---- oda ----
const Oda: React.FC<{ simsek: number }> = ({ simsek }) => {
  const frame = useCurrentFrame()
  const tahtalar = Array.from({ length: 14 }, (_, i) => i)
  const damlalar = Array.from({ length: 46 }, (_, i) => i)
  const binalar = Array.from({ length: 7 }, (_, i) => i)
  return (
    <group>
      {/* zemin: tahtalar */}
      {tahtalar.map((i) => (
        <Kutu key={i} p={[-5.5 + i * 0.85, -0.03, 0]} s={[0.83, 0.06, 16]} c={i % 2 ? '#7a5434' : '#6a482c'} golge={false} />
      ))}
      {/* duvarlar */}
      <Kutu p={[0, 3.5, -4]} s={[14, 7, 0.2]} c="#34496e" golge={false} />
      <Kutu p={[0, 0.6, -3.85]} s={[14, 1.2, 0.12]} c="#3a281c" />
      <Kutu p={[0, 1.24, -3.8]} s={[14, 0.08, 0.2]} c="#5a3f2b" />
      <Kutu p={[-5.2, 3.5, 0]} s={[0.2, 7, 16]} c="#2b3d60" golge={false} />
      <Kutu p={[5.6, 3.5, 0]} s={[0.2, 7, 16]} c="#2b3d60" golge={false} />
      {/* pencere: dışarıda yağmurlu şehir */}
      <group position={[-1.7, 3.4, -3.86]}>
        <mesh>
          <planeGeometry args={[1.8, 2.0]} />
          <meshStandardMaterial color="#10223d" emissive="#28507f" emissiveIntensity={0.55 + simsek * 2.2} />
        </mesh>
        {binalar.map((i) => {
          const g = 0.18 + random(`bina${i}`) * 0.12
          const y = 0.35 + random(`binay${i}`) * 0.6
          return (
            <group key={i}>
              <Kutu p={[-0.78 + i * 0.26, -1 + y / 2, 0.01]} s={[g, y, 0.01]} c="#0a1426" golge={false} />
              {random(`isik${i}`) > 0.35 && (
                <Kutu p={[-0.78 + i * 0.26, -1 + y * 0.7, 0.02]} s={[0.04, 0.05, 0.01]} c="#ffd27a" e="#ffd27a" ei={1.5} golge={false} />
              )}
            </group>
          )
        })}
        {damlalar.map((i) => {
          const x = -0.85 + random(`dx${i}`) * 1.7
          const hiz = 0.07 + random(`dh${i}`) * 0.05
          const y = 1 - ((random(`dy${i}`) * 2 + frame * hiz) % 2)
          return <Kutu key={i} p={[x, y, 0.03]} s={[0.008, 0.16, 0.005]} c="#9cc3ff" e="#9cc3ff" ei={0.8} golge={false} />
        })}
        {/* çerçeve */}
        <Kutu p={[0, 1.05, 0.04]} s={[2.0, 0.1, 0.1]} c="#4a3122" />
        <Kutu p={[0, -1.05, 0.06]} s={[2.1, 0.12, 0.2]} c="#4a3122" />
        <Kutu p={[-0.95, 0, 0.04]} s={[0.1, 2.1, 0.1]} c="#4a3122" />
        <Kutu p={[0.95, 0, 0.04]} s={[0.1, 2.1, 0.1]} c="#4a3122" />
        <Kutu p={[0, 0, 0.04]} s={[0.05, 2.0, 0.06]} c="#4a3122" />
        <Kutu p={[0, 0.1, 0.04]} s={[1.9, 0.05, 0.06]} c="#4a3122" />
      </group>
    </group>
  )
}

// ---- duvar saatleri ----
const Saat: React.FC<{ p: V3; r: number; hiz: number; govde: string }> = ({ p, r, hiz, govde }) => {
  const frame = useCurrentFrame()
  return (
    <group position={p}>
      <Silindir p={[0, 0, -0.03]} r={r * 1.14} h={0.07} c={govde} seg={10} rot={[Math.PI / 2, 0, 0]} m={0.3} />
      <Silindir p={[0, 0, 0.02]} r={r} h={0.04} c="#f2e8d2" seg={10} rot={[Math.PI / 2, 0, 0]} e="#f2e8d2" ei={0.12} />
      <group rotation={[0, 0, -frame * hiz]} position={[0, 0, 0.05]}>
        <Kutu p={[0, r * 0.38, 0]} s={[0.025, r * 0.76, 0.01]} c="#1f2937" golge={false} />
      </group>
      <group rotation={[0, 0, -frame * hiz / 12 - 1]} position={[0, 0, 0.055]}>
        <Kutu p={[0, r * 0.25, 0]} s={[0.035, r * 0.5, 0.01]} c="#1f2937" golge={false} />
      </group>
    </group>
  )
}

const Sarkac: React.FC = () => {
  const frame = useCurrentFrame()
  const a = Math.sin((frame / 40) * Math.PI * 2) * 0.32
  return (
    <group position={[-3.7, 3.0, -3.7]}>
      <Kutu p={[0, 0, 0]} s={[0.9, 2.4, 0.3]} c="#3b2416" />
      <Kutu p={[0, 0, 0.16]} s={[0.6, 1.1, 0.02]} c="#1a120c" golge={false} />
      <Saat p={[0, 0.78, 0.17]} r={0.3} hiz={0.05} govde="#c9a34a" />
      <group position={[0, 0.35, 0.18]} rotation={[0, 0, a]}>
        <Kutu p={[0, -0.4, 0]} s={[0.025, 0.8, 0.01]} c="#c9a34a" m={0.6} golge={false} />
        <Silindir p={[0, -0.82, 0]} r={0.1} h={0.03} c="#d9b35a" seg={10} rot={[Math.PI / 2, 0, 0]} m={0.7} />
      </group>
    </group>
  )
}

// ---- tezgâh + lamba ----
// spot ışığın hedefi sahnede olmalı, yoksa matrisi güncellenmez ve ışık orijine bakar
const LAMBA_HEDEF = new Object3D()
LAMBA_HEDEF.position.set(-0.6, 1.0, -2.6)
const Tezgah: React.FC = () => {
  const frame = useCurrentFrame()
  const titre = 1 + Math.sin(frame * 0.9) * 0.03 + (random(`t${Math.floor(frame / 3)}`) - 0.5) * 0.04
  return (
    <group>
      <Kutu p={[-0.9, 1.0, -2.9]} s={[3.2, 0.14, 1.3]} c="#6b4527" />
      {[[-2.35, -3.4], [0.55, -3.4], [-2.35, -2.35], [0.55, -2.35]].map(([x, z], i) => (
        <Kutu key={i} p={[x, 0.47, z]} s={[0.12, 0.94, 0.12]} c="#4a2f1b" />
      ))}
      <Kutu p={[-0.9, 0.5, -3.3]} s={[3.0, 0.8, 0.5]} c="#553620" />
      {/* lamba */}
      <Silindir p={[0.15, 1.1, -3.1]} r={0.16} h={0.06} c="#1f2933" seg={8} m={0.4} />
      <Kutu p={[0.15, 1.45, -3.1]} s={[0.05, 0.7, 0.05]} c="#1f2933" r={[0, 0, 0.2]} />
      <Kutu p={[0.03, 1.85, -3.0]} s={[0.05, 0.45, 0.05]} c="#1f2933" r={[0.4, 0, -0.9]} />
      <mesh position={[-0.12, 1.95, -2.85]} rotation={[0.5, 0, 0.2]} castShadow>
        <coneGeometry args={[0.24, 0.3, 6, 1, true]} />
        <meshStandardMaterial color="#e11d48" flatShading side={2} roughness={0.5} />
      </mesh>
      <mesh position={[-0.14, 1.86, -2.8]}>
        <icosahedronGeometry args={[0.07, 0]} />
        <meshStandardMaterial color="#fff3c4" emissive="#ffd27a" emissiveIntensity={4 * titre} />
      </mesh>
      <primitive object={LAMBA_HEDEF} />
      <spotLight position={[-0.15, 1.85, -2.78]} target={LAMBA_HEDEF} angle={1.0} penumbra={0.7} intensity={14 * titre} distance={8} decay={1.6} color="#ffb867" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
      <pointLight position={[-0.1, 1.7, -2.4]} intensity={2.5 * titre} distance={6} decay={2} color="#ff9e4a" />
      {/* tezgâhta dişliler ve cep saatleri */}
      {[[-1.9, -2.7, 0.16], [-1.55, -2.95, 0.11], [-1.2, -2.6, 0.08], [-0.7, -2.75, 0.13]].map(([x, z, r], i) => (
        <group key={i} position={[x, 1.1, z]} rotation={[0, (frame * 0.01 + i) * (i % 2 ? 1 : -1), 0]}>
          <Silindir p={[0, 0, 0]} r={r} h={0.04} c={i % 2 ? '#c9a34a' : '#9ca3af'} seg={9} m={0.7} />
        </group>
      ))}
      <Silindir p={[-0.35, 1.09, -2.45]} r={0.14} h={0.04} c="#d9b35a" seg={12} m={0.8} />
      <Silindir p={[-0.35, 1.115, -2.45]} r={0.11} h={0.01} c="#f2e8d2" seg={12} />
    </group>
  )
}

// ---- kasa ----
const KX = 2.75
const KASA_HEDEF = new Object3D()
KASA_HEDEF.position.set(2.75, 0.95, -1.8)
const Kasa: React.FC = () => {
  const frame = useCurrentFrame()
  // şifre: kadran sağa-sola döner, 10 · 12
  const cevir = interpolate(frame, [140, 165, 185, 205, 218], [0, 2.6, -1.1, 1.9, 1.9], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.quad) })
  const kol = interpolate(frame, [212, 226], [0, Math.PI / 2], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  const ac = interpolate(frame, [228, 262], [0, 1.95], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) })
  const isik = interpolate(frame, [228, 268], [0, 9], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  const dis = '#3f6460'
  const ic = '#1c2624'
  return (
    <group>
      {/* gövde (içi boş) */}
      <Kutu p={[KX, 0.9, -2.95]} s={[1.4, 1.7, 0.1]} c={dis} m={0.12} ro={0.55} />
      <Kutu p={[KX - 0.65, 0.9, -2.35]} s={[0.1, 1.7, 1.2]} c={dis} m={0.12} ro={0.55} />
      <Kutu p={[KX + 0.65, 0.9, -2.35]} s={[0.1, 1.7, 1.2]} c={dis} m={0.12} ro={0.55} />
      <Kutu p={[KX, 1.7, -2.35]} s={[1.4, 0.1, 1.2]} c={dis} m={0.12} ro={0.55} />
      <Kutu p={[KX, 0.1, -2.35]} s={[1.4, 0.1, 1.2]} c={dis} m={0.12} ro={0.55} />
      <Kutu p={[KX, 0.9, -2.88]} s={[1.2, 1.5, 0.02]} c={ic} />
      <Kutu p={[KX, 0.86, -2.4]} s={[1.2, 0.05, 1.0]} c="#1e2725" />
      {[[-0.55, -1.85], [0.55, -1.85], [-0.55, -2.85], [0.55, -2.85]].map(([x, z], i) => (
        <Kutu key={i} p={[KX + x, 0.02, z]} s={[0.16, 0.06, 0.16]} c="#111" />
      ))}
      <pointLight position={[KX, 1.2, -2.2]} intensity={isik} distance={5} decay={1.4} color="#ffcf7a" />
      {/* kapı: menteşe solda, dışa açılır */}
      <group position={[KX - 0.7, 0.9, -1.7]} rotation={[0, -ac, 0]}>
        <Kutu p={[0.7, 0, 0.05]} s={[1.38, 1.62, 0.1]} c="#4a716c" m={0.12} ro={0.5} />
        <Kutu p={[0.7, 0, 0.105]} s={[1.1, 1.32, 0.02]} c="#41655f" m={0.12} ro={0.5} />
        {[[0.12, 0.7], [1.28, 0.7], [0.12, -0.7], [1.28, -0.7]].map(([x, y], i) => (
          <Silindir key={i} p={[x, y, 0.11]} r={0.035} h={0.03} c="#a8b8b4" seg={6} rot={[Math.PI / 2, 0, 0]} m={0.8} />
        ))}
        {/* kadran */}
        <group position={[0.7, 0.18, 0.13]} rotation={[0, 0, cevir]}>
          <Silindir p={[0, 0, 0]} r={0.22} h={0.06} c="#d4ad52" seg={16} rot={[Math.PI / 2, 0, 0]} m={0.3} e="#4a3510" ei={0.6} />
          <Silindir p={[0, 0, 0.035]} r={0.16} h={0.02} c="#3a3a3a" seg={16} rot={[Math.PI / 2, 0, 0]} m={0.1} />
          {Array.from({ length: 12 }, (_, i) => (
            <Kutu key={i} p={[Math.sin((i / 12) * Math.PI * 2) * 0.19, Math.cos((i / 12) * Math.PI * 2) * 0.19, 0.035]} r={[0, 0, -(i / 12) * Math.PI * 2]} s={[0.012, 0.04, 0.01]} c="#f5e6b8" golge={false} />
          ))}
          <Silindir p={[0, 0, 0.05]} r={0.05} h={0.04} c="#e0c068" seg={8} rot={[Math.PI / 2, 0, 0]} m={0.3} />
        </group>
        <mesh position={[0.7, 0.44, 0.13]} rotation={[0, 0, Math.PI]}>
          <coneGeometry args={[0.03, 0.06, 3]} />
          <meshStandardMaterial color="#e11d48" emissive="#e11d48" emissiveIntensity={0.6} />
        </mesh>
        {/* kol */}
        <group position={[1.0, -0.35, 0.13]} rotation={[0, 0, kol]}>
          {[0, 1, 2].map((i) => (
            <Kutu key={i} p={[0, 0, 0]} r={[0, 0, (i * Math.PI * 2) / 3]} s={[0.03, 0.3, 0.03]} c="#b9c6c2" m={0.8} golge={false} />
          ))}
          <Silindir p={[0, 0, 0.01]} r={0.045} h={0.05} c="#d1dbd8" seg={8} rot={[Math.PI / 2, 0, 0]} m={0.9} />
        </group>
      </group>
    </group>
  )
}

// ---- 15 mühürlü zarf ----
const Zarflar: React.FC = () => {
  const frame = useCurrentFrame()
  return (
    <group>
      {Array.from({ length: 15 }, (_, i) => {
        const bas: V3 = [KX - 0.25 + random(`zx${i}`) * 0.5, 0.92 + i * 0.022, -2.45 + random(`zz${i}`) * 0.2]
        const t = Easing.out(Easing.cubic)(Math.min(1, Math.max(0, (frame - 262 - i * 4) / 60)))
        const aci = i * 0.95 + 0.4
        const R = 0.45 + i * 0.055
        const son: V3 = [2.05 + Math.cos(aci) * R * 1.1, 1.55 + Math.sin(aci) * R * 0.75, -0.9 + (i % 3) * 0.25]
        const yuz = Math.sin(frame * 0.07 + i) * 0.025 * t
        const p: V3 = [bas[0] + (son[0] - bas[0]) * t, bas[1] + (son[1] - bas[1]) * t + Math.sin(t * Math.PI) * 0.35 + yuz, bas[2] + (son[2] - bas[2]) * t]
        const don = (1 - t) * Math.PI * 2 * (i % 2 ? 1 : -1)
        return (
          <group key={i} position={p} rotation={[-0.25 * t + Math.sin(frame * 0.05 + i) * 0.08 * t, don + 0.35 * Math.sin(i), Math.sin(i * 1.7) * 0.25 * t]}>
            <Kutu p={[0, 0, 0]} s={[0.42, 0.27, 0.015]} c="#efe2c4" ro={0.95} e="#efe2c4" ei={0.22} />
            <Kutu p={[-0.1, 0.06, 0.01]} s={[0.26, 0.012, 0.004]} r={[0, 0, -0.55]} c="#cdbb92" golge={false} />
            <Kutu p={[0.1, 0.06, 0.01]} s={[0.26, 0.012, 0.004]} r={[0, 0, 0.55]} c="#cdbb92" golge={false} />
            <Silindir p={[0, 0, 0.014]} r={0.045} h={0.014} c="#b3261e" seg={7} rot={[Math.PI / 2, 0, 0]} e="#7f1d1d" ei={0.3} />
          </group>
        )
      })}
    </group>
  )
}

// ---- toz zerreleri ----
const Toz: React.FC = () => {
  const frame = useCurrentFrame()
  return (
    <group>
      {Array.from({ length: 34 }, (_, i) => {
        const x = -1.4 + random(`tx${i}`) * 1.6 + Math.sin(frame * 0.01 + i) * 0.1
        const y = 1.1 + ((random(`ty${i}`) * 0.9 + frame * 0.0015 * (1 + (i % 3))) % 0.9)
        const z = -3.1 + random(`tz${i}`) * 1.0
        return (
          <mesh key={i} position={[x, y, z]}>
            <octahedronGeometry args={[0.012, 0]} />
            <meshStandardMaterial color="#ffe6b0" emissive="#ffd27a" emissiveIntensity={1.4} />
          </mesh>
        )
      })}
    </group>
  )
}

const Etiket: React.FC<{ yazi: string; bas: number; son: number }> = ({ yazi, bas, son }) => {
  const frame = useCurrentFrame()
  const o = interpolate(frame, [bas, bas + 8, son - 8, son], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  const y = interpolate(frame, [bas, bas + 10], [24, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.6)) })
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 380, display: 'flex', justifyContent: 'center', opacity: o, transform: `translateY(${y}px)` }}>
      <div style={{ padding: '18px 40px', borderRadius: 22, background: 'rgba(10,14,28,0.72)', border: '3px solid rgba(225,29,72,0.9)', color: '#fff', fontSize: 52, fontWeight: 900, letterSpacing: 1, boxShadow: '0 12px 40px rgba(0,0,0,0.5)' }}>{yazi}</div>
    </div>
  )
}

export const Stil3D: React.FC = () => {
  const frame = useCurrentFrame()
  const simsek = Math.max(interpolate(frame, [36, 39, 48], [0, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }), interpolate(frame, [300, 302, 310], [0, 0.8, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }))
  const giris = interpolate(frame, [0, 14], [0, 1], { extrapolateRight: 'clamp' })
  return (
    <AbsoluteFill style={{ background: '#070b16', fontFamily }}>
      <Audio src={staticFile('stil/ornek20.m4a')} />
      <ThreeCanvas width={1080} height={1920} shadows dpr={1} camera={{ fov: 50, near: 0.05, far: 60, position: [-0.8, 3.2, 9.2] }} gl={{ antialias: true }}>
        <color attach="background" args={['#0a1020']} />
        <fog attach="fog" args={['#0d1528', 10, 26]} />
        <Kamera />
        <hemisphereLight args={['#7d93c8', '#4a3020', 1.15]} />
        <ambientLight intensity={0.3} color="#9aa8d0" />
        {/* kasaya düşen ana ışık (sıcak, önden-soldan) + kameranın yanındaki dolgu ışığı */}
        <primitive object={KASA_HEDEF} />
        <spotLight position={[0.6, 3.6, 1.6]} target={KASA_HEDEF} angle={0.55} penumbra={0.8} intensity={22} distance={10} decay={1.4} color="#ffd9a8" />
        <pointLight position={[1.8, 2.2, 2.6]} intensity={3} distance={9} decay={1.6} color="#b8c8ff" />
        <directionalLight position={[-2, 6, 4]} intensity={0.35 + simsek * 3} color="#7f9cff" />
        <Oda simsek={simsek} />
        <Sarkac />
        <group position={[0, 0, 0]}>
          <Kutu p={[1.9, 3.55, -3.72]} s={[3.4, 0.08, 0.45]} c="#5a3a22" />
          <Saat p={[0.75, 4.0, -3.65]} r={0.3} hiz={0.09} govde="#7c2d12" />
          <Saat p={[1.65, 4.05, -3.65]} r={0.36} hiz={0.05} govde="#c9a34a" />
          <Saat p={[2.6, 3.98, -3.65]} r={0.27} hiz={0.12} govde="#334155" />
          <Saat p={[3.4, 4.0, -3.65]} r={0.3} hiz={0.07} govde="#14532d" />
        </group>
        <Tezgah />
        <Kasa />
        <Zarflar />
        <Toz />
      </ThreeCanvas>
      {/* görüntü dokusu: vinyet + sıcak/soğuk renk */}
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 100%)', pointerEvents: 'none' }} />
      <AbsoluteFill style={{ background: '#fff', opacity: simsek * 0.18 }} />
      <AbsoluteFill style={{ background: '#000', opacity: 1 - giris }} />
      {/* başlık bandı */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, padding: '70px 60px 120px', background: 'linear-gradient(180deg, rgba(5,8,18,0.92) 0%, rgba(5,8,18,0.6) 60%, rgba(5,8,18,0) 100%)', textAlign: 'center' }}>
        <div style={{ color: '#e11d48', fontSize: 40, fontWeight: 900, letterSpacing: 6 }}>BÖLÜM 1</div>
        <div style={{ color: '#fff', fontSize: 68, fontWeight: 900, lineHeight: 1.12, marginTop: 8, textShadow: '0 6px 24px rgba(0,0,0,0.6)' }}>BABAMIN KİLİTLİ KASASI</div>
      </div>
      <Etiket yazi="ŞİFRE: 10 ARALIK" bas={150} son={226} />
      <Etiket yazi="15 MÜHÜRLÜ ZARF" bas={290} son={378} />
      <div style={{ position: 'absolute', right: 44, bottom: 40, color: 'rgba(255,255,255,0.75)', fontSize: 30, fontWeight: 800 }}>Bölüm Hikâyeleri · kurgu</div>
    </AbsoluteFill>
  )
}
