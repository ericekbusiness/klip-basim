// 3D Low-Poly nesne kütüphanesi: src/ikon kataloğundaki her ad için kodla kurulmuş bir nesne (+ "soru" ve bilinmeyen için yedek).
// Ölçü sözleşmesi: taban y=0'da, yükseklik ~1.7, genişlik ≤ 1.6, ön yüz +z (kameraya bakar). t = saniye (sürekli canlılık).
import React from 'react'
import * as THREE from 'three'
import { ALTIN, GUMUS, KOYU, Dd, Gm, Hale, Kb, Kn, Kr, Kt, Ok, Sl, Tr, V3, cek, cokgen, dondur, kl } from './temel'

export type NP = { t: number; v: string }
type N = React.FC<NP>
const PI = Math.PI

// ── ortak şekiller ──
const kalpSekil = () => {
  const s = new THREE.Shape()
  s.moveTo(0, -0.62)
  s.bezierCurveTo(-0.15, -0.45, -0.7, -0.15, -0.7, 0.2)
  s.bezierCurveTo(-0.7, 0.55, -0.35, 0.7, -0.15, 0.6)
  s.bezierCurveTo(-0.05, 0.55, 0, 0.45, 0, 0.38)
  s.bezierCurveTo(0, 0.45, 0.05, 0.55, 0.15, 0.6)
  s.bezierCurveTo(0.35, 0.7, 0.7, 0.55, 0.7, 0.2)
  s.bezierCurveTo(0.7, -0.15, 0.15, -0.45, 0, -0.62)
  return s
}
const yildizSekil = (n = 5, R = 0.7, r = 0.3) =>
  cokgen(Array.from({ length: n * 2 }, (_, i) => {
    const a = PI / 2 + (i * PI) / n
    const q = i % 2 ? r : R
    return [Math.cos(a) * q, Math.sin(a) * q] as [number, number]
  }))
const DAMLA: [number, number][] = [[0, -0.5], [0.22, -0.46], [0.36, -0.34], [0.42, -0.16], [0.38, 0.04], [0.28, 0.22], [0.15, 0.42], [0.05, 0.6], [0, 0.66]]

// ════════════════ A · gündelik / teknoloji ════════════════
const Telefon: N = ({ t }) => (
  <group position={[0, 0.85, 0]} rotation={[-0.06, 0.18, 0.05]}>
    <Kt b={[0.7, 1.36, 0.11]} c="#3b4a63" ro={0.45} />
    <Kt p={[0, 0, 0.058]} b={[0.6, 1.18, 0.01]} c="#2563eb" ei={0.6} g={false} />
    {[0.36, 0.12, -0.12].map((y, i) => (
      <Kt key={i} p={[i % 2 ? 0.07 : -0.06, y, 0.068]} b={[0.42, 0.16, 0.012]} c={i % 2 ? '#a7f3d0' : '#ffffff'} ei={0.55}
        s={[1, kl((t * 1.5 - i * 0.4) % 4), 1]} g={false} />
    ))}
    <Kt p={[0, 0.62, 0.064]} b={[0.18, 0.04, 0.01]} c="#0f172a" g={false} />
    <Sl p={[0, -0.6, 0.062]} r={[PI / 2, 0, 0]} rr={0.035} h={0.01} c="#94a3b8" g={false} />
  </group>
)
const Mesaj: N = ({ t, v }) => {
  const g = cek('balon', () => {
    const s = new THREE.Shape()
    s.moveTo(-0.55, 0.42); s.lineTo(0.55, 0.42); s.quadraticCurveTo(0.72, 0.42, 0.72, 0.25); s.lineTo(0.72, -0.18)
    s.quadraticCurveTo(0.72, -0.35, 0.55, -0.35); s.lineTo(-0.2, -0.35); s.lineTo(-0.48, -0.62); s.lineTo(-0.42, -0.35)
    s.lineTo(-0.55, -0.35); s.quadraticCurveTo(-0.72, -0.35, -0.72, -0.18); s.lineTo(-0.72, 0.25); s.quadraticCurveTo(-0.72, 0.42, -0.55, 0.42)
    return s
  }, 0.22, 0.05)
  return (
    <group position={[0, 0.9, 0]}>
      <Gm geo={g} c="#3b82f6" ro={0.5} />
      {[-0.32, 0, 0.32].map((x, i) => <Kr key={i} p={[x, 0.04 + Math.max(0, Math.sin(t * 6 - i)) * 0.05, 0.17]} rr={0.09} c="#ffffff" ei={0.3} g={false} />)}
    </group>
  )
}
const Bilgisayar: N = ({ t }) => (
  <group position={[0, 0.18, 0]}>
    <Kt p={[0, 0.03, 0.1]} b={[1.5, 0.07, 0.95]} c="#a5b4c8" ro={0.4} />
    <Kt p={[0, 0.07, 0.15]} b={[1.3, 0.01, 0.55]} c="#475569" g={false} />
    <Kt p={[0, 0.075, 0.5]} b={[0.45, 0.01, 0.2]} c="#8796ab" g={false} />
    <group position={[0, 0.06, -0.36]} rotation={[-0.22, 0, 0]}>
      <Kt p={[0, 0.5, 0]} b={[1.5, 1.0, 0.06]} c="#a5b4c8" ro={0.4} />
      <Kt p={[0, 0.5, 0.032]} b={[1.36, 0.86, 0.01]} c="#1e293b" e="#1d4ed8" ei={0.35} g={false} />
      {[0, 1, 2, 3, 4].map((i) => (
        <Kt key={i} p={[-0.52 + (i % 2) * 0.1, 0.8 - i * 0.14, 0.04]} s={[kl((t * 1.5 - i * 0.25) % 3.5), 1, 1]} b={[0.3 + ((i * 37) % 5) * 0.12, 0.05, 0.005]}
          c={i % 2 ? '#5eead4' : '#93c5fd'} ei={1.2} g={false} />
      ))}
    </group>
  </group>
)
const Robot: N = ({ t, v }) => {
  const kirp = (t % 3.2) < 0.12 ? 0.15 : 1
  const kol = Math.sin(t * 3) * 0.35
  return (
    <group>
      <Kt p={[-0.2, 0.18, 0]} b={[0.2, 0.36, 0.26]} c="#64748b" />
      <Kt p={[0.2, 0.18, 0]} b={[0.2, 0.36, 0.26]} c="#64748b" />
      <Kt p={[0, 0.66, 0]} b={[0.8, 0.66, 0.55]} c="#e2e8f0" ro={0.45} />
      <Kt p={[0, 0.7, 0.28]} b={[0.44, 0.3, 0.02]} c={v} ei={0.5} g={false} />
      {[-0.08, 0.04, 0.16].map((x, i) => <Kt key={i} p={[x - 0.04, 0.62, 0.295]} b={[0.07, 0.07, 0.01]} c="#ffffff" ei={(Math.floor(t * 3) + i) % 3 === 0 ? 1.5 : 0.2} g={false} />)}
      <group position={[-0.5, 0.88, 0]} rotation={[0, 0, -0.25]}>
        <Sl p={[0, -0.22, 0]} rr={0.08} h={0.45} c="#94a3b8" /><Kr p={[0, -0.48, 0]} rr={0.11} c="#cbd5e1" />
      </group>
      <group position={[0.5, 0.88, 0]} rotation={[0, 0, 2.6 + kol]}>
        <Sl p={[0, -0.22, 0]} rr={0.08} h={0.45} c="#94a3b8" /><Kr p={[0, -0.48, 0]} rr={0.11} c="#cbd5e1" />
      </group>
      <Kt p={[0, 1.27, 0]} b={[0.72, 0.52, 0.55]} c="#f1f5f9" ro={0.45} />
      <Kt p={[0, 1.27, 0.28]} b={[0.56, 0.32, 0.02]} c="#1e293b" g={false} />
      <Kr p={[-0.14, 1.28, 0.3]} rr={0.07} d={0} s={[1, kirp, 1]} c="#22d3ee" ei={1.8} g={false} />
      <Kr p={[0.14, 1.28, 0.3]} rr={0.07} d={0} s={[1, kirp, 1]} c="#22d3ee" ei={1.8} g={false} />
      <Sl p={[0, 1.62, 0]} rr={0.025} h={0.2} c="#94a3b8" />
      <Kr p={[0, 1.74, 0]} rr={0.06} d={0} c="#ef4444" ei={0.8 + 0.6 * Math.sin(t * 5)} />
      <Kt p={[-0.4, 1.27, 0]} b={[0.08, 0.22, 0.22]} c={v} />
      <Kt p={[0.4, 1.27, 0]} b={[0.08, 0.22, 0.22]} c={v} />
    </group>
  )
}
const Internet: N = ({ t }) => (
  <group position={[0, 0.45, 0]}>
    <Kr p={[0, 0.06, 0]} rr={0.13} c="#22d3ee" ei={1} />
    {[0.38, 0.66, 0.94].map((r, i) => (
      <Tr key={i} p={[0, 0.06, 0]} r={[0, 0, PI / 4]} rr={r} t={0.07} n={4} k={10} arc={PI / 2}
        c="#22d3ee" ei={((Math.floor(t * 3) % 4) > i ? 1.3 : 0.25)} />
    ))}
    <Hale p={[0, 0.4, 0]} c="#22d3ee" s={2.4} o={0.35} />
  </group>
)
const Kamera: N = ({ t }) => (
  <group position={[0, 0.62, 0]} rotation={[0, -0.3, 0]}>
    <Kt b={[1.2, 0.76, 0.5]} c="#4b5563" ro={0.5} />
    <Kt p={[-0.32, 0.46, 0]} b={[0.34, 0.16, 0.36]} c="#4b5563" />
    <Kt p={[0.36, 0.43, 0]} b={[0.22, 0.1, 0.22]} c="#e5e7eb" ei={(t % 2.4) < 0.12 ? 2 : 0} />
    <Sl p={[0.05, -0.02, 0.32]} r={[PI / 2, 0, 0]} rr={0.3} h={0.22} n={12} c="#9ca3af" />
    <Sl p={[0.05, -0.02, 0.44]} r={[PI / 2, 0, 0]} rr={0.22} h={0.04} n={12} c="#1e3a8a" e="#3b82f6" ei={0.4} />
    <Kr p={[-0.02, 0.06, 0.46]} rr={0.05} d={0} c="#ffffff" ei={1.2} g={false} />
    <Kr p={[0.48, 0.22, 0.26]} rr={0.04} d={0} c="#ef4444" ei={Math.sin(t * 6) > 0 ? 2 : 0.3} g={false} />
  </group>
)
const Mikrofon: N = () => (
  <group>
    <Sl p={[0, 0.03, 0]} rr={0.4} h={0.06} c={KOYU} n={12} />
    <Sl p={[0, 0.5, 0]} rr={0.04} h={0.9} c="#94a3b8" />
    <Tr p={[0, 0.98, 0]} r={[0, PI / 2, 0]} rr={0.26} t={0.03} arc={PI} c="#94a3b8" />
    <Sl p={[0, 1.08, 0]} rr={[0.17, 0.14]} h={0.34} c="#475569" />
    <Kr p={[0, 1.38, 0]} rr={0.27} s={[1, 1.2, 1]} c="#cbd5e1" ro={0.5} />
    {[1.22, 1.38, 1.54].map((y) => <Tr key={y} p={[0, y, 0]} r={[PI / 2, 0, 0]} rr={y === 1.38 ? 0.272 : 0.23} t={0.018} n={3} c="#64748b" />)}
  </group>
)
const OyunKolu: N = ({ v }) => (
  <group position={[0, 0.8, 0]} rotation={[0.5, 0, 0]}>
    <Kt b={[0.9, 0.42, 0.3]} c="#4338ca" ro={0.5} />
    <Kr p={[-0.48, -0.12, 0]} rr={0.3} s={[1, 1.15, 0.9]} c="#4338ca" />
    <Kr p={[0.48, -0.12, 0]} rr={0.3} s={[1, 1.15, 0.9]} c="#4338ca" />
    <Kt p={[-0.45, 0.02, 0.2]} b={[0.24, 0.07, 0.06]} c={KOYU} /><Kt p={[-0.45, 0.02, 0.2]} b={[0.07, 0.24, 0.06]} c={KOYU} />
    {([[0.45, 0.12, '#22c55e'], [0.45, -0.08, '#ef4444'], [0.35, 0.02, '#3b82f6'], [0.55, 0.02, '#facc15']] as [number, number, string][]).map(([x, y, c], i) =>
      <Kr key={i} p={[x, y, 0.2]} rr={0.06} d={0} c={c} ei={0.35} />)}
    <Sl p={[-0.15, -0.12, 0.2]} r={[PI / 2, 0, 0]} rr={0.08} h={0.08} c="#1f2937" />
    <Sl p={[0.15, -0.12, 0.2]} r={[PI / 2, 0, 0]} rr={0.08} h={0.08} c="#1f2937" />
    <Kt p={[0, 0.12, 0.16]} b={[0.16, 0.05, 0.02]} c={v} ei={0.8} />
  </group>
)
const Saat: N = ({ t }) => (
  <group position={[0, 0.78, 0]}>
    {[-1, 1].map((k) => <Sl key={k} p={[k * 0.38, -0.62, 0]} r={[0, 0, k * 0.5]} rr={0.05} h={0.3} c={KOYU} />)}
    <Sl r={[PI / 2, 0, 0]} rr={0.62} h={0.3} n={16} c="#ef4444" ro={0.5} />
    <Sl p={[0, 0, 0.152]} r={[PI / 2, 0, 0]} rr={0.52} h={0.01} n={16} c="#fff8e7" ei={0.12} g={false} />
    {Array.from({ length: 12 }, (_, i) => <Kt key={i} p={[Math.sin(i * PI / 6) * 0.44, Math.cos(i * PI / 6) * 0.44, 0.16]} r={[0, 0, -i * PI / 6]} b={[0.03, i % 3 ? 0.05 : 0.1, 0.01]} c={KOYU} g={false} />)}
    <group rotation={[0, 0, -t * 2.2]} position={[0, 0, 0.17]}><Kt p={[0, 0.19, 0]} b={[0.035, 0.38, 0.015]} c={KOYU} g={false} /></group>
    <group rotation={[0, 0, -t * 0.25 - 1]} position={[0, 0, 0.175]}><Kt p={[0, 0.13, 0]} b={[0.05, 0.26, 0.015]} c={KOYU} g={false} /></group>
    <Kr p={[0, 0, 0.18]} rr={0.04} d={0} c="#ef4444" g={false} />
    {[-1, 1].map((k) => <Kb key={k} p={[k * 0.38, 0.56, 0]} r={[0, 0, -k * 0.6]} rr={0.2} c="#fbbf24" {...{ mt: 0.15 }} />)}
    <Kt p={[0, 0.7, 0]} b={[0.06, 0.12, 0.06]} c={KOYU} />
  </group>
)
const Takvim: N = ({ t, v }) => {
  const cevir = kl(((t % 3) - 2.2) / 0.6)
  return (
    <group position={[0, 0.82, 0]}>
      <Kt b={[1.2, 1.2, 0.1]} c="#ffffff" ro={0.9} />
      <Kt p={[0, 0.48, 0.02]} b={[1.2, 0.3, 0.14]} c="#ef4444" />
      {[-0.35, 0.35].map((x) => <Tr key={x} p={[x, 0.64, 0]} r={[0, PI / 2, 0]} rr={0.08} t={0.02} c="#94a3b8" />)}
      {Array.from({ length: 15 }, (_, i) => (
        <Kt key={i} p={[-0.4 + (i % 5) * 0.2, 0.2 - Math.floor(i / 5) * 0.22, 0.056]} b={[0.14, 0.14, 0.01]}
          c={i === 8 ? v : '#cbd5e1'} ei={i === 8 ? 0.6 : 0} g={false} />
      ))}
      <group position={[0, 0.33, 0.07]} rotation={[cevir * PI * 0.9, 0, 0]}>
        <Kt p={[0, -0.4, 0]} b={[1.16, 0.8, 0.012]} c="#f8fafc" op={cevir > 0 ? 1 : 0} g={false} />
      </group>
    </group>
  )
}
const Ampul: N = ({ t }) => {
  const p = 0.9 + Math.sin(t * 3) * 0.1
  return (
    <group position={[0, 0.12, 0]}>
      <Sl p={[0, 0.13, 0]} rr={0.2} h={0.26} c="#94a3b8" n={8} />
      {[0.06, 0.14, 0.22].map((y) => <Tr key={y} p={[0, y + 0.02, 0]} r={[PI / 2, 0, 0]} rr={0.205} t={0.025} n={3} k={10} c="#cbd5e1" />)}
      <Sl p={[0, 0.33, 0]} rr={[0.28, 0.2]} h={0.14} c="#e2e8f0" n={8} />
      <Kr p={[0, 0.82, 0]} rr={0.52} c="#ffd84a" e="#eab308" ei={0.5 * p} />
      <Tr p={[0, 0.72, 0]} rr={0.11} t={0.02} n={3} k={8} arc={PI} c="#fb923c" ei={2} g={false} />
      <Hale p={[0, 0.82, 0]} c="#fde047" s={2.6} o={0.38 * p} />
    </group>
  )
}
const Kilit: N = () => (
  <group>
    <Tr p={[0, 0.98, 0]} rr={0.3} t={0.075} n={6} k={12} arc={PI} {...GUMUS} />
    <Sl p={[-0.3, 0.88, 0]} rr={0.075} h={0.22} {...GUMUS} />
    <Sl p={[0.3, 0.88, 0]} rr={0.075} h={0.22} {...GUMUS} />
    <Kt p={[0, 0.45, 0]} b={[0.98, 0.82, 0.42]} {...ALTIN} />
    <Kt p={[0, 0.45, 0.2]} b={[0.84, 0.68, 0.04]} {...ALTIN} ei={0.45} g={false} />
    <Sl p={[0, 0.53, 0.23]} r={[PI / 2, 0, 0]} rr={0.08} h={0.04} c={KOYU} g={false} />
    <Kt p={[0, 0.38, 0.23]} b={[0.07, 0.2, 0.04]} c={KOYU} g={false} />
  </group>
)
const Anahtar: N = () => (
  <group position={[0, 0.85, 0]} rotation={[0, 0, -0.75]}>
    <Tr p={[0, 0.5, 0]} rr={0.26} t={0.09} n={5} k={12} {...ALTIN} />
    <Kt p={[0, -0.1, 0]} b={[0.12, 0.95, 0.1]} {...ALTIN} />
    <Kt p={[0.12, -0.42, 0]} b={[0.16, 0.1, 0.1]} {...ALTIN} />
    <Kt p={[0.1, -0.24, 0]} b={[0.12, 0.09, 0.1]} {...ALTIN} />
    <Kt p={[0, 0.22, 0]} b={[0.24, 0.07, 0.12]} {...ALTIN} />
  </group>
)
const Zarf: N = ({ t }) => {
  const kapak = cek('zarf-kapak', () => cokgen([[-0.68, 0], [0.68, 0], [0, -0.48]]), 0.02, 0)
  return (
    <group position={[0, 0.75, 0]} rotation={[0.1, -0.2, Math.sin(t * 1.2) * 0.05]}>
      <Kt b={[1.36, 0.9, 0.08]} c="#fdf2d6" ro={0.95} />
      <Gm geo={kapak} p={[0, 0.27, 0.06]} c="#ecdcb0" />
      <Kt p={[-0.33, -0.18, 0.045]} r={[0, 0, 0.55]} b={[0.8, 0.02, 0.01]} c="#e2cf9f" g={false} />
      <Kt p={[0.33, -0.18, 0.045]} r={[0, 0, -0.55]} b={[0.8, 0.02, 0.01]} c="#e2cf9f" g={false} />
      <Sl p={[0, 0.04, 0.08]} r={[PI / 2, 0, 0]} rr={0.12} h={0.05} n={9} c="#b91c1c" e="#7f1d1d" ei={0.4} />
    </group>
  )
}
const Kitap: N = ({ v }) => (
  <group>
    {([[0.18, '#1d4ed8', 0.1], [0.5, '#b91c1c', -0.12], [0.8, '#15803d', 0.06]] as [number, string, number][]).map(([y, c, r], i) => (
      <group key={i} position={[0, y - 0.04, 0]} rotation={[0, r, 0]}>
        <Kt b={[1.2, 0.26, 0.85]} c={c} ro={0.7} />
        <Kt p={[0.03, 0, 0]} b={[1.16, 0.2, 0.8]} c="#fef9ec" ro={0.95} />
        <Kt p={[-0.58, 0, 0]} b={[0.06, 0.27, 0.86]} c={c} />
      </group>
    ))}
    <group position={[0, 1.02, 0.05]} rotation={[-0.25, 0.2, 0]}>
      <Kt p={[-0.3, 0, 0]} r={[0, 0, 0.12]} b={[0.6, 0.05, 0.8]} c="#fffaf0" ro={0.95} />
      <Kt p={[0.3, 0, 0]} r={[0, 0, -0.12]} b={[0.6, 0.05, 0.8]} c="#fffaf0" ro={0.95} />
      <Kt p={[0, -0.05, 0]} b={[1.28, 0.04, 0.86]} c={v} />
      {[0, 1, 2].map((i) => <Kt key={i} p={[0.3, 0.04, -0.2 + i * 0.15]} r={[0, 0, -0.12]} b={[0.4, 0.01, 0.03]} c="#94a3b8" g={false} />)}
    </group>
  </group>
)
const Ev: N = () => (
  <group>
    <Kt p={[0, 0.45, 0]} b={[1.2, 0.9, 0.95]} c="#fde7b0" />
    <Sl p={[0, 1.18, 0]} r={[0, 0, PI / 2]} rr={0.72} h={1.34} n={3} c="#dc2626" s={[1, 1, 1.45]} />
    <Kt p={[0.36, 1.3, -0.1]} b={[0.18, 0.4, 0.18]} c="#9a3412" />
    <Kt p={[0, 0.28, 0.48]} b={[0.3, 0.56, 0.03]} c="#92400e" />
    <Kr p={[0.09, 0.28, 0.5]} rr={0.03} d={0} {...ALTIN} />
    {[-0.36, 0.36].map((x) => (
      <group key={x} position={[x, 0.55, 0.48]}>
        <Kt b={[0.26, 0.26, 0.03]} c="#fff3b0" e="#fbbf24" ei={0.9} g={false} />
        <Kt p={[0, 0, 0.02]} b={[0.04, 0.28, 0.02]} c="#ffffff" g={false} /><Kt p={[0, 0, 0.02]} b={[0.28, 0.04, 0.02]} c="#ffffff" g={false} />
      </group>
    ))}
  </group>
)

// ════════════════ B · ulaşım / para / duygu ════════════════
const Araba: N = ({ t }) => (
  <group position={[0, 0.02, 0]} rotation={[0, -0.35, 0]}>
    <Kt p={[0, 0.38, 0]} b={[1.6, 0.38, 0.8]} c="#ef4444" ro={0.45} />
    <Kt p={[-0.08, 0.72, 0]} b={[0.9, 0.34, 0.72]} c="#ef4444" ro={0.45} />
    <Kt p={[-0.08, 0.73, 0]} b={[0.8, 0.26, 0.74]} c="#bae6fd" e="#7dd3fc" ei={0.25} />
    <Kt p={[-0.08, 0.73, 0]} b={[0.06, 0.3, 0.76]} c="#ef4444" />
    {[-0.52, 0.52].map((x) => [-0.4, 0.4].map((z) => (
      <group key={`${x}${z}`} position={[x, 0.2, z]} rotation={[0, 0, -t * 6]}>
        <Sl r={[PI / 2, 0, 0]} rr={0.2} h={0.14} n={10} c="#374151" />
        <Sl r={[PI / 2, 0, 0]} rr={0.1} h={0.16} n={6} c="#e5e7eb" />
      </group>
    )))}
    <Kt p={[0.81, 0.42, 0.26]} b={[0.02, 0.09, 0.16]} c="#fef9c3" ei={1.5} g={false} />
    <Kt p={[0.81, 0.42, -0.26]} b={[0.02, 0.09, 0.16]} c="#fef9c3" ei={1.5} g={false} />
    <Kt p={[-0.81, 0.44, 0]} b={[0.02, 0.08, 0.6]} c="#b91c1c" ei={0.6} g={false} />
  </group>
)
const Ucak: N = ({ t }) => (
  <group position={[0, 0.85, 0]} rotation={[0.15, -0.6, Math.sin(t) * 0.12]}>
    <Sl r={[0, 0, PI / 2]} rr={[0.18, 0.2]} h={1.5} n={10} c="#f1f5f9" ro={0.5} />
    <Kn p={[0.88, 0, 0]} r={[0, 0, -PI / 2]} rr={0.18} h={0.28} n={10} c="#f1f5f9" />
    <Kn p={[-0.86, 0.04, 0]} r={[0, 0, PI / 2]} rr={0.19} h={0.24} n={10} c="#e2e8f0" />
    <Kt p={[0.05, -0.04, 0]} r={[0, 0.25, 0]} b={[0.42, 0.04, 1.9]} c="#3b82f6" />
    <Kt p={[-0.75, 0.06, 0]} b={[0.22, 0.03, 0.64]} c="#3b82f6" />
    <Kt p={[-0.76, 0.26, 0]} r={[0, 0, 0.35]} b={[0.26, 0.36, 0.03]} c="#ef4444" />
    {[-0.4, 0.4].map((z) => <Sl key={z} p={[0.12, -0.16, z]} r={[0, 0, PI / 2]} rr={0.08} h={0.3} c="#94a3b8" />)}
    {Array.from({ length: 6 }, (_, i) => <Kt key={i} p={[0.5 - i * 0.18, 0.08, 0.18]} b={[0.07, 0.06, 0.01]} c="#1e3a8a" ei={0.3} g={false} />)}
  </group>
)
const Gemi: N = ({ t }) => {
  const govde = cek('gemi-govde', () => cokgen([[-0.85, 0.2], [0.9, 0.2], [0.65, -0.22], [-0.62, -0.22]]), 0.55, 0.03)
  return (
    <group position={[0, 0.3, 0]} rotation={[Math.sin(t * 1.3) * 0.04, -0.45, Math.sin(t * 1.1) * 0.05]}>
      <Gm geo={govde} c="#8b5a2b" />
      <Kt p={[0, 0.24, 0]} b={[1.7, 0.05, 0.58]} c="#c08a4e" />
      <Kt p={[0, 0.06, 0.3]} b={[1.4, 0.06, 0.01]} c="#fbbf24" g={false} />
      {[-0.3, 0.32].map((x, i) => (
        <group key={i} position={[x, 0.25, 0]}>
          <Sl p={[0, 0.6, 0]} rr={0.03} h={1.2} c="#6b4423" />
          <Kt p={[0, 0.72, 0.02]} r={[0, 0, 0]} b={[0.62 - i * 0.08, 0.5, 0.03]} c="#fff7e6" ro={0.95} s={[1, 1, 1 + Math.sin(t * 2 + i) * 0.3]} />
          <Kt p={[0, 0.3, 0.02]} b={[0.72 - i * 0.08, 0.34, 0.03]} c="#fff7e6" ro={0.95} />
        </group>
      ))}
      <Kt p={[0.32, 1.48, 0]} b={[0.22, 0.12, 0.01]} c="#dc2626" s={[1, 1, 1]} />
    </group>
  )
}
const Harita: N = () => (
  <group position={[0, 0.7, 0]} rotation={[-0.35, 0.15, 0]}>
    {[-0.48, 0, 0.48].map((x, i) => (
      <group key={i} position={[x, 0, 0]} rotation={[0, i === 1 ? 0 : (i ? -0.3 : 0.3), 0]}>
        <Kt b={[0.5, 1.0, 0.03]} c="#f6e7b4" ro={0.95} />
        <Kt p={[0.05 - i * 0.03, 0.18 - i * 0.12, 0.02]} b={[0.26, 0.32, 0.01]} c="#86c06c" g={false} />
        <Kt p={[-0.08, -0.25 + i * 0.1, 0.02]} b={[0.22, 0.2, 0.01]} c="#7cc4e6" g={false} />
      </group>
    ))}
    {Array.from({ length: 7 }, (_, i) => <Kt key={i} p={[-0.55 + i * 0.16, -0.3 + Math.sin(i * 0.9) * 0.22, 0.05]} r={[0, 0, 0.4]} b={[0.08, 0.03, 0.01]} c="#dc2626" g={false} />)}
    <group position={[0.5, 0.15, 0.12]}>
      <Kn p={[0, 0.12, 0]} r={[PI, 0, 0]} rr={0.08} h={0.22} n={6} c="#dc2626" />
      <Kr p={[0, 0.27, 0]} rr={0.11} c="#ef4444" ei={0.3} />
    </group>
  </group>
)
const Para: N = ({ t }) => (
  <group>
    {Array.from({ length: 6 }, (_, i) => (
      <group key={i} position={[-0.12, 0.08 + i * 0.1, 0]} rotation={[0, (i * 0.37) % 0.3 - 0.15, 0]}>
        <Kt b={[1.2, 0.08, 0.62]} c="#22c55e" ro={0.85} />
        <Kt p={[0, 0.001, 0]} b={[0.3, 0.082, 0.64]} c="#bbf7d0" g={false} />
      </group>
    ))}
    {Array.from({ length: 5 }, (_, i) => <Sl key={i} p={[0.55, 0.05 + i * 0.09, 0.32]} rr={0.22} h={0.08} n={12} {...ALTIN} />)}
    <group position={[0.15, 1.15 + Math.sin(t * 2) * 0.08, 0]} rotation={[0.3, t * 1.2, 0.2]}>
      <Kt b={[1.0, 0.03, 0.5]} c="#4ade80" ro={0.85} />
    </group>
  </group>
)
const Altin: N = ({ t }) => (
  <group>
    {([[-0.42, 0.14, 0], [0.0, 0.14, 0], [0.42, 0.14, 0], [-0.21, 0.42, 0], [0.21, 0.42, 0], [0, 0.7, 0]] as V3[]).map((p, i) => (
      <Sl key={i} p={p} r={[0, PI / 4, 0]} rr={[0.22, 0.3]} h={0.28} n={4} {...ALTIN} s={[1, 1, 0.75]} />
    ))}
    <Ok p={[0.35, 1.05, 0.2]} rr={0.07} s={1 + Math.sin(t * 6) * 0.4} c="#ffffff" ei={2} g={false} />
    <Hale p={[0, 0.5, 0.3]} c="#fbbf24" s={2} o={0.3} />
  </group>
)
const Cuzdan: N = () => (
  <group position={[0, 0.55, 0]} rotation={[0, -0.25, 0]}>
    <Kt p={[-0.12, 0.4, -0.05]} r={[0, 0, 0.12]} b={[0.8, 0.4, 0.03]} c="#22c55e" ro={0.85} />
    <Kt p={[0.1, 0.36, -0.02]} r={[0, 0, -0.08]} b={[0.8, 0.4, 0.03]} c="#4ade80" ro={0.85} />
    <Kt b={[1.2, 0.85, 0.24]} c="#92400e" ro={0.7} />
    <Kt p={[0.1, 0.12, 0.13]} b={[1.0, 0.36, 0.06]} c="#7c2d12" />
    <Sl p={[0.42, 0.12, 0.17]} r={[PI / 2, 0, 0]} rr={0.07} h={0.04} {...ALTIN} />
  </group>
)
const KrediKarti: N = ({ t }) => (
  <group position={[0, 0.85, 0]} rotation={[-0.2, 0.4 + Math.sin(t) * 0.15, 0.15]}>
    <Kt b={[1.4, 0.88, 0.05]} c="#2563eb" ro={0.4} />
    <Kt p={[0.1, 0.2, 0.026]} b={[1.2, 0.2, 0.005]} c="#60a5fa" g={false} />
    <Kt p={[-0.42, 0.05, 0.03]} b={[0.24, 0.18, 0.01]} {...ALTIN} g={false} />
    {Array.from({ length: 4 }, (_, i) => <Kt key={i} p={[-0.45 + i * 0.3, -0.2, 0.03]} b={[0.22, 0.05, 0.01]} c="#dbeafe" g={false} />)}
    <Kr p={[0.45, -0.3, 0.03]} rr={0.08} d={0} s={[1, 1, 0.2]} c="#ef4444" g={false} />
    <Kr p={[0.55, -0.3, 0.035]} rr={0.08} d={0} s={[1, 1, 0.2]} c="#f59e0b" g={false} />
  </group>
)
const Grafik: React.FC<NP & { asagi?: boolean }> = ({ t, asagi }) => {
  const renk = asagi ? '#ef4444' : '#22c55e'
  const ok = cek('ok', () => cokgen([[-0.07, -0.5], [0.07, -0.5], [0.07, 0.25], [0.2, 0.25], [0, 0.55], [-0.2, 0.25], [-0.07, 0.25]]), 0.12, 0.02)
  const b = kl(t / 1.2 + 0.4)
  return (
    <group>
      <Kt p={[0, 0.03, 0]} b={[1.4, 0.06, 0.6]} c="#e2e8f0" />
      {[0, 1, 2, 3].map((i) => {
        const h = (asagi ? 1.1 - i * 0.24 : 0.35 + i * 0.25) * b
        return <Kt key={i} p={[-0.48 + i * 0.32, 0.06 + h / 2, 0]} b={[0.22, Math.max(0.01, h), 0.3]} c={i === 3 ? renk : '#93a3b8'} ei={i === 3 ? 0.25 : 0} />
      })}
      <Gm geo={ok} p={[0.1, 1.2, 0.3]} r={[0, 0, asagi ? PI - 0.75 : -0.75]} c={renk} ei={0.35} s={1.1} />
    </group>
  )
}
const GrafikYukari: N = (p) => <Grafik {...p} />
const GrafikAsagi: N = (p) => <Grafik {...p} asagi />
const Hediye: N = ({ v }) => (
  <group>
    <Kt p={[0, 0.42, 0]} b={[0.95, 0.84, 0.95]} c={v} ro={0.6} />
    <Kt p={[0, 0.9, 0]} b={[1.05, 0.18, 1.05]} c={v} ro={0.6} />
    <Kt p={[0, 0.5, 0]} b={[0.16, 1.0, 1.07]} c="#fde047" ei={0.2} />
    <Kt p={[0, 0.5, 0]} b={[1.07, 1.0, 0.16]} c="#fde047" ei={0.2} />
    <Tr p={[-0.2, 1.1, 0]} r={[0, 0, 0.5]} rr={0.18} t={0.06} s={[1, 0.7, 1]} c="#fde047" ei={0.2} />
    <Tr p={[0.2, 1.1, 0]} r={[0, 0, -0.5]} rr={0.18} t={0.06} s={[1, 0.7, 1]} c="#fde047" ei={0.2} />
    <Kr p={[0, 1.04, 0]} rr={0.09} d={0} c="#facc15" />
  </group>
)
const Kupa: N = () => {
  const kase = dondur('kupa', [[0, 0], [0.2, 0.02], [0.4, 0.15], [0.5, 0.4], [0.52, 0.62], [0.48, 0.64]], 12)
  return (
    <group>
      <Kt p={[0, 0.1, 0]} b={[0.8, 0.2, 0.6]} c="#78350f" />
      <Kt p={[0, 0.25, 0]} b={[0.6, 0.1, 0.46]} c="#92400e" />
      <Kt p={[0, 0.1, 0.305]} b={[0.4, 0.1, 0.01]} {...ALTIN} g={false} />
      <Sl p={[0, 0.5, 0]} rr={[0.07, 0.16]} h={0.42} n={8} {...ALTIN} />
      <Gm geo={kase} p={[0, 0.7, 0]} {...ALTIN} cift />
      {[-1, 1].map((k) => <Tr key={k} p={[k * 0.5, 1.05, 0]} r={[0, 0, k > 0 ? -PI / 2 : PI / 2]} rr={0.17} t={0.045} arc={PI} {...ALTIN} />)}
      <Ok p={[-0.25, 1.32, 0.3]} rr={0.06} c="#ffffff" ei={2} g={false} />
    </group>
  )
}
const Tac: N = () => (
  <group position={[0, 0.35, 0]}>
    <Sl p={[0, 0.22, 0]} rr={[0.58, 0.52]} h={0.44} n={10} acik {...ALTIN} />
    {Array.from({ length: 5 }, (_, i) => {
      const a = (i / 5) * PI * 2
      return (
        <group key={i} position={[Math.sin(a) * 0.55, 0.6, Math.cos(a) * 0.55]}>
          <Kn rr={0.14} h={0.36} n={4} {...ALTIN} />
          <Kr p={[0, 0.22, 0]} rr={0.06} d={0} c="#fff7c2" ei={0.6} />
        </group>
      )
    })}
    {Array.from({ length: 5 }, (_, i) => {
      const a = (i / 5) * PI * 2 + PI / 5
      return <Ok key={i} p={[Math.sin(a) * 0.57, 0.22, Math.cos(a) * 0.57]} rr={0.09} c={i % 2 ? '#2563eb' : '#dc2626'} ei={0.5} />
    })}
    <Sl p={[0, 0.03, 0]} rr={0.6} h={0.08} n={10} c="#dc2626" />
  </group>
)
const Kalp: N = ({ t }) => {
  const g = cek('kalp', kalpSekil, 0.32, 0.08)
  const atis = 1 + Math.max(0, Math.sin(t * 7)) * 0.08
  return (
    <group position={[0, 0.9, 0]} scale={atis}>
      <Gm geo={g} c="#ef4444" ro={0.45} e="#7f1d1d" ei={0.35} s={1.15} />
      <Kr p={[-0.32, 0.38, 0.22]} rr={0.08} d={0} c="#ffffff" op={0.7} g={false} />
      <Hale p={[0, 0, 0.1]} c="#fb7185" s={2.4} o={0.35} />
    </group>
  )
}
const Gozyasi: N = ({ t }) => {
  const damla = dondur('damla', DAMLA, 9)
  const d = (t * 0.7) % 1
  return (
    <group position={[0, 0.85, 0]}>
      <Kr rr={0.62} c="#fcd34d" ro={0.6} />
      <Kt p={[-0.22, 0.12, 0.56]} r={[0, 0, -0.35]} b={[0.18, 0.04, 0.02]} c={KOYU} g={false} />
      <Kt p={[0.22, 0.12, 0.56]} r={[0, 0, 0.35]} b={[0.18, 0.04, 0.02]} c={KOYU} g={false} />
      <Tr p={[0, -0.28, 0.54]} rr={0.16} t={0.03} arc={PI} c={KOYU} n={3} k={8} g={false} />
      <Gm geo={damla} p={[-0.3, -0.05 - d * 0.5, 0.58]} s={0.35 * (1 - d * 0.3)} c="#60a5fa" e="#1d4ed8" ei={0.3} ro={0.3} />
    </group>
  )
}
const Beyin: N = ({ t }) => (
  <group position={[0, 0.85, 0]} rotation={[0, Math.sin(t * 0.8) * 0.3, 0]}>
    {([[-0.25, 0.15, 0.1, 0.33], [-0.32, -0.05, -0.2, 0.3], [-0.2, 0.2, -0.3, 0.3], [-0.35, -0.12, 0.2, 0.26],
       [0.25, 0.15, 0.1, 0.33], [0.32, -0.05, -0.2, 0.3], [0.2, 0.2, -0.3, 0.3], [0.35, -0.12, 0.2, 0.26]] as [number, number, number, number][]).map(([x, y, z, r], i) => (
      <Kr key={i} p={[x, y, z]} rr={r} c={i % 2 ? '#f9a8d4' : '#f472b6'} ro={0.6} />
    ))}
    <Kt p={[0, 0.1, 0]} b={[0.03, 0.5, 0.9]} c="#be185d" />
    <Sl p={[0.02, -0.42, -0.1]} rr={[0.1, 0.07]} h={0.4} c="#f472b6" />
    {[0, 1, 2].map((i) => <Kr key={i} p={[Math.sin(t * 2 + i * 2) * 0.35, 0.38, Math.cos(t * 2 + i * 2) * 0.35]} rr={0.04} d={0} c="#67e8f9" ei={2} g={false} />)}
  </group>
)

// ════════════════ C · tehlike / yemek / uzay ════════════════
const Goz: N = ({ t }) => {
  const kirp = (t % 3.5) < 0.14 ? 0.12 : 1
  const bak = Math.sin(t * 0.9) * 0.12
  return (
    <group position={[0, 0.88, 0]} scale={[1, kirp, 1]}>
      <Kr rr={0.6} s={[1.3, 0.78, 0.6]} c="#f8fafc" ro={0.5} />
      <Sl p={[bak, 0, 0.32]} r={[PI / 2, 0, 0]} rr={0.27} h={0.04} n={14} c="#2563eb" e="#1e40af" ei={0.3} />
      <Sl p={[bak, 0, 0.345]} r={[PI / 2, 0, 0]} rr={0.12} h={0.02} n={12} c="#111827" />
      <Kr p={[bak + 0.08, 0.08, 0.36]} rr={0.045} d={0} c="#ffffff" ei={1.5} g={false} />
      <Tr p={[0, 0, 0.05]} rr={0.62} t={0.05} s={[1.27, 0.78, 1]} c="#8b5e3c" n={3} k={16} />
    </group>
  )
}
const Uyari: N = ({ t }) => (
  <group position={[0, 0.82, 0]} rotation={[0, 0, Math.sin(t * 2) * 0.04]}>
    <Sl r={[PI / 2, 0, 0]} rr={0.82} h={0.14} n={3} c="#dc2626" s={[1, 1, 1]} />
    <Sl p={[0, -0.03, 0.03]} r={[PI / 2, 0, 0]} rr={0.66} h={0.16} n={3} c="#facc15" ei={0.15} />
    <Kt p={[0, 0.06, 0.12]} b={[0.11, 0.42, 0.04]} c="#1f2937" g={false} />
    <Kr p={[0, -0.27, 0.12]} rr={0.07} d={0} c="#1f2937" g={false} />
  </group>
)
const Ates: N = ({ t }) => {
  const f = (k: number) => 1 + Math.sin(t * 9 + k * 2) * 0.12 + Math.sin(t * 15 + k) * 0.06
  return (
    <group>
      <Sl p={[0, 0.1, 0]} r={[0, 0.6, PI / 2]} rr={0.09} h={1.0} c="#7c4a24" />
      <Sl p={[0, 0.1, 0]} r={[0, -0.6, PI / 2]} rr={0.09} h={1.0} c="#6b3f1f" />
      <Kn p={[0, 0.55, 0]} rr={0.38} h={0.95 * f(0)} n={7} c="#f97316" ei={1.3} g={false} />
      <Kn p={[0.12, 0.45, 0.1]} rr={0.22} h={0.6 * f(1)} n={6} c="#fb923c" ei={1.4} g={false} />
      <Kn p={[-0.14, 0.42, 0.06]} rr={0.2} h={0.55 * f(2)} n={6} c="#ef4444" ei={1.2} g={false} />
      <Kn p={[0, 0.42, 0.15]} rr={0.17} h={0.45 * f(3)} n={6} c="#fde047" ei={1.8} g={false} />
      {[0, 1, 2, 3].map((i) => { const y = (t * 0.6 + i * 0.25) % 1; return <Ok key={i} p={[Math.sin(i * 3 + t) * 0.3, 0.6 + y * 1.1, 0.1]} rr={0.035 * (1 - y)} c="#fde68a" ei={2} g={false} /> })}
      <Hale p={[0, 0.6, 0.2]} c="#fb923c" s={2.6} o={0.5} />
    </group>
  )
}
const Bomba: N = ({ t }) => (
  <group position={[0, 0.62, 0]}>
    <Kr rr={0.58} c="#475569" ro={0.4} />
    <Kr p={[-0.2, 0.24, 0.4]} rr={0.1} d={0} c="#cbd5e1" op={0.8} g={false} />
    <Sl p={[0.22, 0.52, 0]} r={[0, 0, -0.4]} rr={0.14} h={0.18} c="#64748b" />
    <Sl p={[0.36, 0.7, 0]} r={[0, 0, -0.8]} rr={0.025} h={0.26} c="#d6a85a" />
    <Ok p={[0.47, 0.8, 0]} rr={0.1 + Math.sin(t * 20) * 0.03} r={[t, t * 2, 0]} c="#fde047" ei={2.5} g={false} />
    <Hale p={[0.47, 0.8, 0.05]} c="#fb923c" s={0.9 + Math.sin(t * 17) * 0.2} o={0.8} />
  </group>
)
const Buhar: React.FC<{ t: number; y: number }> = ({ t, y }) => (
  <>{[0, 1, 2].map((i) => { const u = (t * 0.5 + i / 3) % 1; return <Kr key={i} p={[Math.sin(u * 6 + i) * 0.08, y + u * 0.6, 0]} rr={0.08 + u * 0.08} d={0} c="#ffffff" op={0.55 * (1 - u)} g={false} /> })}</>
)
const Kahve: N = ({ t }) => (
  <group>
    <Sl p={[0, 0.03, 0]} rr={0.52} h={0.05} n={14} c="#f8fafc" />
    <Sl p={[0, 0.38, 0]} rr={[0.36, 0.28]} h={0.66} n={12} c="#ffffff" ro={0.4} />
    <Sl p={[0, 0.7, 0]} rr={0.33} h={0.02} n={12} c="#6b3a1f" />
    <Tr p={[0.38, 0.42, 0]} rr={0.15} t={0.05} c="#ffffff" />
    <Kt p={[0, 0.4, 0.33]} b={[0.3, 0.12, 0.01]} c="#dc2626" g={false} />
    <Buhar t={t} y={0.8} />
  </group>
)
const Cay: N = ({ t }) => {
  const bardak = dondur('cay', [[0, 0], [0.2, 0], [0.24, 0.1], [0.2, 0.3], [0.14, 0.45], [0.16, 0.6], [0.26, 0.85], [0.28, 0.95]], 10)
  const cay = dondur('cay-ic', [[0, 0.03], [0.18, 0.03], [0.22, 0.1], [0.18, 0.3], [0.12, 0.45], [0.14, 0.6], [0.23, 0.8], [0, 0.8]], 10)
  return (
    <group position={[0, 0.1, 0]} scale={1.25}>
      <Sl p={[0, -0.04, 0]} rr={0.42} h={0.04} n={14} c="#dc2626" />
      <Sl p={[0, -0.015, 0]} rr={0.3} h={0.01} n={14} c="#ffffff" />
      <Gm geo={cay} c="#c2410c" e="#7c2d12" ei={0.4} op={0.95} />
      <Gm geo={bardak} c="#e0f2fe" op={0.35} cift ro={0.1} />
      <Kt p={[0.3, 0.02, 0.1]} r={[0, 0.4, 0]} b={[0.4, 0.015, 0.05]} {...GUMUS} />
      <Buhar t={t} y={1.0} />
    </group>
  )
}
const Ekmek: N = () => (
  <group position={[0, 0.32, 0]} rotation={[0, -0.4, 0]}>
    <Kr rr={0.5} s={[1.45, 0.62, 0.8]} c="#d97706" ro={0.8} />
    <Kr p={[0, 0.06, 0]} rr={0.48} s={[1.4, 0.58, 0.76]} c="#f59e0b" ro={0.8} />
    {[-0.36, 0, 0.36].map((x) => <Kt key={x} p={[x, 0.33, 0]} r={[0, 0.6, 0]} b={[0.08, 0.04, 0.42]} c="#92400e" g={false} />)}
    <group position={[0.55, -0.12, 0.55]} rotation={[0, 0.3, 0]}>
      <Kt b={[0.4, 0.38, 0.08]} c="#fde68a" ro={0.9} /><Kt p={[0, 0, -0.005]} b={[0.46, 0.44, 0.07]} c="#b45309" />
    </group>
  </group>
)
const Tencere: N = ({ t }) => (
  <group>
    <Sl p={[0, 0.38, 0]} rr={[0.6, 0.55]} h={0.7} n={14} c="#dc2626" ro={0.45} />
    <Sl p={[0, 0.75, 0]} rr={0.63} h={0.06} n={14} c="#e5e7eb" />
    <Kb p={[0, 0.77, 0]} rr={0.6} s={[1, 0.25, 1]} c="#e5e7eb" />
    <Sl p={[0, 0.96, 0]} rr={0.08} h={0.08} n={8} c={KOYU} />
    {[-1, 1].map((k) => <Kt key={k} p={[k * 0.7, 0.62, 0]} b={[0.2, 0.08, 0.16]} c={KOYU} />)}
    <Buhar t={t} y={1.05} />
  </group>
)
const Roket: N = ({ t }) => {
  const f = 1 + Math.sin(t * 14) * 0.15
  return (
    <group position={[0, 0.28 + Math.sin(t * 2) * 0.05, 0]} rotation={[0, t * 0.6, 0]}>
      <Sl p={[0, 0.65, 0]} rr={[0.26, 0.3]} h={0.9} n={10} c="#f1f5f9" ro={0.45} />
      <Kn p={[0, 1.3, 0]} rr={0.26} h={0.42} n={10} c="#ef4444" />
      <Sl p={[0, 0.82, 0.27]} r={[PI / 2, 0, 0]} rr={0.11} h={0.06} n={10} c="#38bdf8" e="#0ea5e9" ei={0.5} />
      <Tr p={[0, 0.82, 0.27]} rr={0.11} t={0.025} n={3} c="#94a3b8" />
      {[0, 1, 2, 3].map((i) => (
        <group key={i} rotation={[0, (i * PI) / 2, 0]}><Kt p={[0, 0.3, 0.33]} r={[0.35, 0, 0]} b={[0.04, 0.36, 0.24]} c="#ef4444" /></group>
      ))}
      <Sl p={[0, 0.16, 0]} rr={[0.2, 0.16]} h={0.12} n={10} c="#64748b" />
      <Kn p={[0, -0.12, 0]} r={[PI, 0, 0]} rr={0.17} h={0.45 * f} n={8} c="#fb923c" ei={1.6} g={false} />
      <Kn p={[0, -0.05, 0]} r={[PI, 0, 0]} rr={0.1} h={0.28 * f} n={8} c="#fef08a" ei={2} g={false} />
      <Hale p={[0, -0.1, 0]} c="#fb923c" s={1.6} o={0.6} />
    </group>
  )
}
const Gezegen: N = ({ t }) => (
  <group position={[0, 0.88, 0]} rotation={[0.35, 0, 0.3]}>
    <group rotation={[0, t * 0.5, 0]}>
      <Kr rr={0.55} c="#f59e0b" ro={0.7} />
      <Tr r={[PI / 2, 0, 0]} rr={0.555} t={0.05} n={3} k={16} c="#fde68a" />
      <Tr p={[0, 0.25, 0]} r={[PI / 2, 0, 0]} rr={0.49} t={0.04} n={3} k={16} c="#b45309" />
    </group>
    <Tr r={[PI / 2 - 0.05, 0, 0]} rr={0.92} t={0.13} n={2} k={24} s={[1, 1, 0.12]} c="#c4b5fd" e="#7c3aed" ei={0.3} />
  </group>
)
const Dunya: N = ({ t }) => (
  <group position={[0, 0.88, 0]} rotation={[0.3, t * 0.45, 0.2]}>
    <Kr rr={0.66} c="#2563eb" e="#1e3a8a" ei={0.15} ro={0.6} />
    {([[0.4, 0.3, 0.4, 0.3], [-0.3, 0.1, 0.55, 0.28], [0.1, -0.35, 0.5, 0.26], [-0.5, -0.2, -0.2, 0.3], [0.3, 0.4, -0.45, 0.25], [0, 0.6, 0, 0.2]] as [number, number, number, number][]).map(([x, y, z, r], i) => {
      const n = Math.hypot(x, y, z)
      return <Kr key={i} p={[(x / n) * 0.6, (y / n) * 0.6, (z / n) * 0.6]} rr={r} d={0} s={[1, 0.8, 1]} c={i === 5 ? '#f8fafc' : '#22c55e'} ro={0.85} />
    })}
  </group>
)
const Yildiz: N = ({ t }) => {
  const g = cek('yildiz', () => yildizSekil(5, 0.72, 0.3), 0.26, 0.06)
  return (
    <group position={[0, 0.88, 0]} rotation={[0, Math.sin(t * 1.2) * 0.5, 0]}>
      <Gm geo={g} {...ALTIN} ei={0.6} s={1.05} />
      <Hale p={[0, 0, -0.1]} c="#fde047" s={2.8} o={0.45} />
    </group>
  )
}
const Uydu: N = ({ t }) => (
  <group position={[0, 0.88, 0]} rotation={[0.3, t * 0.4, 0.2]}>
    <Kt b={[0.42, 0.42, 0.42]} {...ALTIN} />
    {[-1, 1].map((k) => (
      <group key={k} position={[k * 0.62, 0, 0]}>
        <Sl r={[0, 0, PI / 2]} rr={0.025} h={0.2} c="#94a3b8" p={[-k * 0.28, 0, 0]} />
        <Kt b={[0.6, 0.36, 0.02]} c="#1d4ed8" e="#1e40af" ei={0.3} />
        <Kt p={[0, 0, 0.012]} b={[0.6, 0.012, 0.01]} c="#93c5fd" g={false} /><Kt p={[0, 0, 0.012]} b={[0.012, 0.36, 0.01]} c="#93c5fd" g={false} />
      </group>
    ))}
    <Kn p={[0, 0.34, 0]} r={[PI, 0, 0]} rr={0.2} h={0.14} n={10} c="#f1f5f9" />
    <Sl p={[0, 0.3, 0]} rr={0.012} h={0.3} c="#cbd5e1" />
    <Kr p={[0, 0.46, 0]} rr={0.03} d={0} c="#ef4444" ei={2} g={false} />
  </group>
)
const Teleskop: N = () => (
  <group>
    {[0, 1, 2].map((i) => <group key={i} rotation={[0, (i * 2 * PI) / 3, 0]}><Sl p={[0, 0.4, 0.2]} r={[-0.42, 0, 0]} rr={0.03} h={0.9} c="#78350f" /></group>)}
    <group position={[0, 0.9, 0]} rotation={[0, -0.4, 0.75]}>
      <Sl rr={[0.16, 0.12]} h={1.3} n={10} c="#1d4ed8" ro={0.45} />
      <Sl p={[0, 0.66, 0]} rr={0.19} h={0.1} n={10} c="#e5e7eb" />
      <Sl p={[0, 0.72, 0]} rr={0.15} h={0.02} n={10} c="#bae6fd" ei={0.8} />
      <Sl p={[0, -0.7, 0]} rr={0.06} h={0.16} c="#e5e7eb" />
      <Tr p={[0, 0.15, 0]} r={[PI / 2, 0, 0]} rr={0.15} t={0.03} n={3} c={ALTIN.c} />
    </group>
  </group>
)
const Dna: N = ({ t }) => (
  <group position={[0, 0.1, 0]} rotation={[0, t * 0.8, 0.12]}>
    {Array.from({ length: 10 }, (_, i) => {
      const y = i * 0.16, a = i * 0.62
      const x = Math.cos(a) * 0.38, z = Math.sin(a) * 0.38
      return (
        <group key={i}>
          <Kr p={[x, y, z]} rr={0.08} d={0} c="#3b82f6" ei={0.25} />
          <Kr p={[-x, y, -z]} rr={0.08} d={0} c="#ec4899" ei={0.25} />
          <Sl p={[0, y, 0]} r={[0, -a, PI / 2]} rr={0.025} h={0.72} n={5} c={i % 2 ? '#a7f3d0' : '#fde68a'} />
        </group>
      )
    })}
  </group>
)
const Mikroskop: N = () => (
  <group rotation={[0, -0.5, 0]}>
    <Kt p={[0, 0.06, 0.05]} b={[0.8, 0.12, 0.62]} c="#e2e8f0" />
    <Kt p={[0, 0.48, -0.2]} r={[0.2, 0, 0]} b={[0.18, 0.78, 0.2]} c="#e2e8f0" />
    <Kt p={[0, 0.5, 0.12]} b={[0.5, 0.04, 0.4]} c={KOYU} />
    <group position={[0, 0.98, 0.05]} rotation={[0.45, 0, 0]}>
      <Sl rr={0.11} h={0.7} n={10} c="#f8fafc" />
      <Sl p={[0, 0.42, 0]} rr={0.07} h={0.2} n={8} c={KOYU} />
      <Sl p={[0, -0.4, 0]} rr={[0.07, 0.04]} h={0.16} n={8} c="#64748b" />
    </group>
    <Sl p={[0.14, 0.5, -0.2]} r={[0, 0, PI / 2]} rr={0.08} h={0.12} c="#64748b" />
    <Kt p={[0, 0.53, 0.12]} b={[0.18, 0.01, 0.12]} c="#a7f3d0" ei={0.8} g={false} />
  </group>
)

// ════════════════ D · doğa / tarih / gizem / spor ════════════════
const KUTUP = Array.from({ length: 12 }, (_, i) => {
  const y = 1 - (i / 11) * 2, r = Math.sqrt(1 - y * y), a = i * 2.4
  return [Math.cos(a) * r, y, Math.sin(a) * r] as V3
})
const Virus: N = ({ t }) => (
  <group position={[0, 0.88, 0]} rotation={[t * 0.3, t * 0.5, 0]}>
    <Kr rr={0.45} c="#22c55e" ro={0.6} />
    {KUTUP.map(([x, y, z], i) => {
      const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(x, y, z))
      const e = new THREE.Euler().setFromQuaternion(q)
      return (
        <group key={i} rotation={[e.x, e.y, e.z]}>
          <Sl p={[0, 0.55, 0]} rr={0.03} h={0.22} n={5} c="#16a34a" />
          <Kr p={[0, 0.68, 0]} rr={0.07} d={0} c="#ef4444" ei={0.4} />
        </group>
      )
    })}
  </group>
)
const Ay: N = ({ t }) => {
  const g = cek('hilal', () => {
    const s = new THREE.Shape()
    s.absarc(0, 0, 0.7, 1.12, 2 * PI - 1.12, false)
    s.absarc(0.315, 0, 0.63, -1.58, 1.58, true)
    return s
  }, 0.22, 0.05)
  return (
    <group position={[0, 0.88, 0]} rotation={[0, Math.sin(t * 0.7) * 0.3, 0.25]}>
      <Gm geo={g} c="#fef3c7" e="#fde68a" ei={0.55} />
      <Hale p={[-0.2, 0, -0.1]} c="#fde68a" s={2.6} o={0.4} />
      {[[0.6, 0.55], [0.75, -0.2], [0.35, -0.65]].map(([x, y], i) => <Ok key={i} p={[x, y, 0]} rr={0.06 + Math.sin(t * 4 + i) * 0.02} c="#ffffff" ei={2} g={false} />)}
    </group>
  )
}
const KumSaati: N = ({ t }) => {
  const u = (t * 0.25) % 1
  return (
    <group rotation={[0, t * 0.3, 0]}>
      <Sl p={[0, 0.05, 0]} rr={0.52} h={0.1} n={6} c="#92400e" />
      <Sl p={[0, 1.55, 0]} rr={0.52} h={0.1} n={6} c="#92400e" />
      {[0, 1, 2].map((i) => { const a = (i * 2 * PI) / 3; return <Sl key={i} p={[Math.sin(a) * 0.44, 0.8, Math.cos(a) * 0.44]} rr={0.035} h={1.45} c="#b45309" /> })}
      <Kn p={[0, 1.15, 0]} r={[PI, 0, 0]} rr={0.36} h={0.7} n={10} c="#e0f2fe" op={0.35} cift />
      <Kn p={[0, 0.45, 0]} rr={0.36} h={0.7} n={10} c="#e0f2fe" op={0.35} cift />
      <Kn p={[0, 0.95 + (1 - u) * 0.12, 0]} r={[PI, 0, 0]} rr={0.3 * (1 - u * 0.8)} h={0.5 * (1 - u * 0.8)} n={10} c="#fbbf24" ei={0.2} />
      <Kn p={[0, 0.1 + 0.2 * u, 0]} rr={0.08 + 0.24 * u} h={0.04 + 0.4 * u} n={10} c="#fbbf24" ei={0.2} />
      <Sl p={[0, 0.55, 0]} rr={0.012} h={0.7} c="#fbbf24" ei={0.4} g={false} />
    </group>
  )
}
const Buz: N = ({ t }) => (
  <group rotation={[0, Math.sin(t * 0.6) * 0.3, 0]}>
    {([[-0.28, 0.28, 0.1, 0.5, 0.3], [0.3, 0.25, -0.05, 0.46, -0.4], [0.02, 0.72, 0, 0.44, 0.8]] as [number, number, number, number, number][]).map(([x, y, z, b, r], i) => (
      <group key={i} position={[x, y, z]} rotation={[r * 0.3, r, r * 0.2]}>
        <Kt b={[b * 1.12, b * 1.12, b * 1.12]} c="#6cc4f5" e="#0284c7" ei={0.3} op={0.9} ro={0.15} />
        <Kt p={[-b * 0.28, b * 0.28, b * 0.57]} b={[b * 0.3, b * 0.08, 0.01]} c="#ffffff" ei={1} g={false} />
      </group>
    ))}
    <Ok p={[0.45, 0.9, 0.2]} rr={0.12} s={[0.6, 1.4, 0.6]} c="#e0f2fe" ei={0.5} />
    <Ok p={[-0.5, 0.75, -0.1]} rr={0.1} s={[0.6, 1.5, 0.6]} c="#e0f2fe" ei={0.5} />
  </group>
)
const Piramit: N = () => (
  <group>
    <Kn p={[0.1, 0.65, -0.1]} r={[0, PI / 4, 0]} rr={0.95} h={1.3} n={4} c="#e0b46a" ro={0.9} />
    <Kn p={[-0.6, 0.35, 0.35]} r={[0, PI / 4 + 0.2, 0]} rr={0.45} h={0.7} n={4} c="#d4a35a" ro={0.9} />
    <Kt p={[0, 0.02, 0]} b={[1.8, 0.04, 1.4]} c="#f2d091" />
    <Kn p={[0.1, 1.2, -0.1]} r={[0, PI / 4, 0]} rr={0.2} h={0.25} n={4} c="#fde68a" ei={0.3} />
  </group>
)
const KilicTek: React.FC<{ r: number }> = ({ r }) => (
    <group rotation={[0, 0, r]}>
      <Kt p={[0, 0.25, 0]} b={[0.1, 1.15, 0.03]} c="#e5e7eb" mt={0.1} ro={0.3} e="#64748b" ei={0.2} />
      <Kn p={[0, 0.88, 0]} rr={0.07} h={0.16} n={4} s={[1, 1, 0.3]} c="#e5e7eb" />
      <Kt p={[0, -0.34, 0]} b={[0.42, 0.07, 0.08]} {...ALTIN} />
      <Sl p={[0, -0.5, 0]} rr={0.04} h={0.26} n={6} c="#78350f" />
      <Kr p={[0, -0.66, 0]} rr={0.06} d={0} {...ALTIN} />
    </group>
)
const Kilic: N = ({ v }) => (
    <group position={[0, 0.9, 0]}>
      <Sl p={[0, 0, -0.12]} r={[PI / 2, 0, 0]} rr={0.55} h={0.08} n={12} c={v} />
      <Tr p={[0, 0, -0.07]} rr={0.55} t={0.04} n={3} k={16} {...ALTIN} />
      <KilicTek r={0.6} /><KilicTek r={-0.6} />
    </group>
)
const Kale: N = ({ t }) => (
  <group>
    <Kt p={[0, 0.45, 0]} b={[1.0, 0.9, 0.7]} c="#b8b0a4" ro={0.9} />
    {Array.from({ length: 5 }, (_, i) => <Kt key={i} p={[-0.4 + i * 0.2, 0.96, 0.33]} b={[0.1, 0.12, 0.06]} c="#b8b0a4" />)}
    {[-0.55, 0.55].map((x) => (
      <group key={x} position={[x, 0, 0.1]}>
        <Sl p={[0, 0.6, 0]} rr={0.22} h={1.2} n={8} c="#a8a095" ro={0.9} />
        <Kn p={[0, 1.38, 0]} rr={0.28} h={0.38} n={8} c="#b91c1c" />
        <Sl p={[0, 1.7, 0]} rr={0.012} h={0.3} c={KOYU} />
        <Kt p={[0.09, 1.78, 0]} b={[0.16, 0.1, 0.01]} c="#dc2626" s={[1 + Math.sin(t * 4 + x) * 0.1, 1, 1]} />
      </group>
    ))}
    <Kt p={[0, 0.25, 0.36]} b={[0.32, 0.5, 0.02]} c="#5b3a1e" />
    <Kb p={[0, 0.5, 0.36]} r={[PI / 2, 0, 0]} rr={0.16} s={[1, 0.12, 1]} c="#5b3a1e" />
  </group>
)
const Mum: N = ({ t }) => {
  const f = 1 + Math.sin(t * 11) * 0.12 + Math.sin(t * 7) * 0.06
  return (
    <group>
      <Sl p={[0, 0.04, 0]} rr={0.42} h={0.08} n={12} {...ALTIN} />
      <Sl p={[0, 0.55, 0]} rr={0.22} h={0.95} n={10} c="#fef3c7" ro={0.8} />
      <Kr p={[0.17, 0.92, 0.1]} rr={0.06} d={0} s={[1, 1.8, 1]} c="#fef3c7" />
      <Kr p={[-0.12, 0.86, 0.16]} rr={0.05} d={0} s={[1, 2, 1]} c="#fef3c7" />
      <Sl p={[0, 1.07, 0]} rr={0.012} h={0.08} c={KOYU} />
      <group position={[Math.sin(t * 5) * 0.01, 1.2, 0]} scale={[1, f, 1]}>
        <Kr rr={0.07} d={0} s={[1, 1.1, 1]} c="#fde68a" ei={2.2} g={false} />
        <Kn p={[0, 0.1, 0]} rr={0.065} h={0.2} n={6} c="#fb923c" ei={1.8} g={false} />
      </group>
      <Hale p={[0, 1.25, 0.05]} c="#fdba74" s={1.6 * f} o={0.6} />
    </group>
  )
}
const Kurukafa: N = ({ t }) => (
  <group position={[0, 0.72, 0]} rotation={[0, Math.sin(t * 0.8) * 0.25, 0]}>
    <Kr p={[0, 0.18, 0]} rr={0.52} s={[1, 0.95, 1]} c="#f5f5f4" ro={0.8} />
    <Kt p={[0, -0.25, 0.08]} b={[0.56, 0.3, 0.5]} c="#f5f5f4" ro={0.8} />
    {[-0.19, 0.19].map((x) => <Kr key={x} p={[x, 0.08, 0.42]} rr={0.13} d={0} s={[1, 1.1, 0.5]} c="#3f3a36" />)}
    <Kn p={[0, -0.1, 0.46]} r={[PI, 0, 0]} rr={0.06} h={0.12} n={3} c="#3f3a36" />
    {[-0.15, -0.05, 0.05, 0.15].map((x) => <Kt key={x} p={[x, -0.33, 0.33]} b={[0.07, 0.1, 0.03]} c="#ffffff" g={false} />)}
    {[-0.19, 0.19].map((x) => <Kr key={'g' + x} p={[x, 0.08, 0.45]} rr={0.035} d={0} c="#ef4444" ei={1 + Math.sin(t * 3) * 0.8} g={false} />)}
  </group>
)
const Hayalet: N = ({ t }) => (
  <group position={[0, 0.25 + Math.sin(t * 1.6) * 0.08, 0]} rotation={[0, 0, Math.sin(t * 1.1) * 0.08]}>
    <Kb p={[0, 0.95, 0]} rr={0.46} c="#f8fafc" e="#e0e7ff" ei={0.35} op={0.93} />
    <Sl p={[0, 0.6, 0]} rr={[0.46, 0.5]} h={0.7} n={10} acik c="#f8fafc" e="#e0e7ff" ei={0.35} op={0.93} />
    {Array.from({ length: 6 }, (_, i) => {
      const a = (i / 6) * PI * 2 + t
      return <Kn key={i} p={[Math.sin(a) * 0.38, 0.17, Math.cos(a) * 0.38]} r={[PI, 0, 0]} rr={0.16} h={0.22 + Math.sin(t * 3 + i) * 0.04} n={5} c="#f8fafc" e="#e0e7ff" ei={0.35} op={0.93} />
    })}
    {[-0.15, 0.15].map((x) => <Kr key={x} p={[x, 1.0, 0.41]} rr={0.07} d={0} s={[1, 1.5, 0.5]} c="#1e1b4b" />)}
    <Kr p={[0, 0.8, 0.44]} rr={0.07} d={0} s={[1, 1.3, 0.4]} c="#1e1b4b" />
    <Hale p={[0, 0.8, -0.2]} c="#c7d2fe" s={2.4} o={0.35} />
  </group>
)
const KarTanesi: N = ({ t }) => (
  <group position={[0, 0.88, 0]} rotation={[0, Math.sin(t) * 0.4, t * 0.4]}>
    {Array.from({ length: 6 }, (_, i) => (
      <group key={i} rotation={[0, 0, (i * PI) / 3]}>
        <Kt p={[0, 0.34, 0]} b={[0.1, 0.68, 0.1]} c="#5bbcf2" e="#0ea5e9" ei={0.35} />
        <Kt p={[-0.1, 0.48, 0]} r={[0, 0, 0.8]} b={[0.08, 0.26, 0.08]} c="#5bbcf2" e="#0ea5e9" ei={0.35} />
        <Kt p={[0.1, 0.48, 0]} r={[0, 0, -0.8]} b={[0.08, 0.26, 0.08]} c="#5bbcf2" e="#0ea5e9" ei={0.35} />
      </group>
    ))}
    <Sl r={[PI / 2, 0, 0]} rr={0.15} h={0.12} n={6} c="#e0f2fe" e="#38bdf8" ei={0.5} />
    <Hale p={[0, 0, -0.1]} c="#bae6fd" s={2.2} o={0.35} />
  </group>
)
const Simsek: N = ({ t }) => {
  const g = cek('simsek', () => cokgen([[0.1, 0.75], [-0.35, 0.0], [-0.05, 0.0], [-0.2, -0.75], [0.35, 0.12], [0.05, 0.12], [0.3, 0.75]]), 0.2, 0.04)
  const c = (t % 1.6) < 0.18 ? 2.4 : 0.8
  return (
    <group position={[0, 0.8, 0]}>
      {([[-0.3, 0.72, 0.3], [0.05, 0.8, 0.36], [0.38, 0.7, 0.28]] as V3[]).map(([x, y, r], i) => <Kr key={i} p={[x, y, -0.1]} rr={r} c="#cbd5e1" ro={0.9} />)}
      <Gm geo={g} p={[0, -0.12, 0.1]} c="#facc15" ei={c} />
      <Hale p={[0, -0.1, 0.2]} c="#fde047" s={2.2} o={0.3 * c} />
    </group>
  )
}
const Agac: N = ({ t }) => (
  <group rotation={[0, 0, Math.sin(t * 1.3) * 0.02]}>
    <Sl p={[0, 0.4, 0]} rr={[0.1, 0.16]} h={0.8} n={7} c="#7c4a24" />
    <Kr p={[0, 1.05, 0]} rr={0.52} c="#22c55e" ro={0.85} />
    <Kr p={[-0.32, 0.88, 0.1]} rr={0.36} c="#16a34a" ro={0.85} />
    <Kr p={[0.34, 0.9, -0.05]} rr={0.38} c="#15803d" ro={0.85} />
    <Kr p={[0.05, 1.45, 0.05]} rr={0.3} c="#4ade80" ro={0.85} />
    {[[0.25, 1.1, 0.45], [-0.3, 1.2, 0.3], [0.1, 0.8, 0.5]].map((p, i) => <Kr key={i} p={p as V3} rr={0.06} d={0} c="#ef4444" ei={0.25} />)}
  </group>
)
const Dag: N = () => (
  <group>
    <Kn p={[0.05, 0.75, -0.1]} rr={0.85} h={1.5} n={6} c="#64748b" ro={0.9} />
    <Kn p={[0.05, 1.27, -0.1]} rr={0.3} h={0.48} n={6} c="#f8fafc" />
    <Kn p={[-0.55, 0.45, 0.25]} r={[0, 0.5, 0]} rr={0.55} h={0.9} n={5} c="#475569" ro={0.9} />
    <Kn p={[-0.55, 0.78, 0.25]} r={[0, 0.5, 0]} rr={0.17} h={0.25} n={5} c="#f8fafc" />
    <Kn p={[0.6, 0.38, 0.3]} rr={0.45} h={0.76} n={5} c="#6b7f6a" ro={0.9} />
  </group>
)
const SuDamlasi: N = ({ t }) => {
  const damla = dondur('damla', DAMLA, 9)
  const u = (t * 0.8) % 1
  return (
    <group>
      <Gm geo={damla} p={[0, 0.95 + Math.sin(t * 2) * 0.05, 0]} s={1.2} c="#38bdf8" e="#0369a1" ei={0.3} ro={0.25} />
      <Kr p={[-0.15, 1.05, 0.4]} rr={0.08} d={0} s={[1, 1.6, 0.5]} c="#ffffff" op={0.8} g={false} />
      <Tr p={[0, 0.05, 0]} r={[PI / 2, 0, 0]} rr={0.2 + u * 0.55} t={0.03} n={3} k={18} c="#7dd3fc" op={1 - u} ei={0.4} g={false} />
    </group>
  )
}
const FutbolTopu: N = ({ t }) => (
  <group position={[0, 0.62 + Math.abs(Math.sin(t * 3)) * 0.2, 0]} rotation={[t * 1.5, t, 0]}>
    <Kr rr={0.58} c="#f8fafc" ro={0.6} />
    {KUTUP.map(([x, y, z], i) => {
      const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(x, y, z))
      const e = new THREE.Euler().setFromQuaternion(q)
      return <group key={i} rotation={[e.x, e.y, e.z]}><Sl p={[0, 0.555, 0]} rr={0.17} h={0.06} n={5} c="#1f2937" /></group>
    })}
  </group>
)
const Duduk: N = () => (
  <group position={[0, 0.7, 0]} rotation={[0, -0.5, 0.15]}>
    <Sl r={[PI / 2, 0, 0]} rr={0.34} h={0.32} n={12} c="#f97316" ro={0.4} />
    <Kt p={[0.45, 0.17, 0]} b={[0.65, 0.18, 0.3]} c="#f97316" ro={0.4} />
    <Kt p={[0.18, 0.28, 0]} b={[0.16, 0.06, 0.32]} c={KOYU} />
    <Tr p={[-0.34, 0.22, 0]} r={[0, PI / 2, 0]} rr={0.1} t={0.025} c="#94a3b8" />
    <Tr p={[-0.55, -0.2, 0]} r={[0, PI / 2, 0.4]} rr={0.35} t={0.02} n={3} c="#3b82f6" arc={PI * 1.3} />
  </group>
)
const Stadyum: N = ({ t }) => (
  <group position={[0, 0.05, 0]}>
    <Sl p={[0, 0.02, 0]} rr={0.62} h={0.04} n={16} s={[1.2, 1, 0.8]} c="#22c55e" />
    <Kt p={[0, 0.045, 0]} b={[0.02, 0.01, 0.9]} c="#ffffff" g={false} />
    <Tr p={[0, 0.045, 0]} r={[PI / 2, 0, 0]} rr={0.16} t={0.012} n={3} k={14} c="#ffffff" g={false} />
    <Sl p={[0, 0.25, 0]} rr={[0.95, 0.75]} h={0.45} n={16} s={[1.15, 1, 0.82]} acik c="#94a3b8" />
    {[-1, 1].map((x) => [-1, 1].map((z) => (
      <group key={`${x}${z}`} position={[x * 0.9, 0, z * 0.6]}>
        <Sl p={[0, 0.6, 0]} rr={0.03} h={1.2} c="#cbd5e1" />
        <Kt p={[0, 1.22, 0]} b={[0.24, 0.14, 0.06]} c="#fefce8" ei={1.5 + Math.sin(t * 2 + x) * 0.2} />
      </group>
    )))}
  </group>
)
const KirmiziKart: N = ({ t }) => (
  <group position={[0, 0.9, 0]}>
    <Kt p={[-0.18, -0.02, -0.06]} r={[0, 0, 0.18]} b={[0.68, 0.98, 0.04]} c="#facc15" ei={0.2} />
    <group rotation={[0, Math.sin(t * 1.5) * 0.25, -0.12]}>
      <Kt b={[0.72, 1.02, 0.05]} c="#dc2626" ei={0.25} ro={0.4} />
      <Kt p={[0, 0, 0.026]} b={[0.62, 0.92, 0.005]} c="#ef4444" ei={0.25} g={false} />
    </group>
  </group>
)
const GolAgi: N = ({ t }) => (
  <group position={[0, 0, -0.1]}>
    {[-0.75, 0.75].map((x) => <Sl key={x} p={[x, 0.5, 0.25]} rr={0.04} h={1.0} c="#ffffff" />)}
    <Sl p={[0, 1.0, 0.25]} r={[0, 0, PI / 2]} rr={0.04} h={1.54} c="#ffffff" />
    {Array.from({ length: 7 }, (_, i) => <Kt key={'v' + i} p={[-0.72 + i * 0.24, 0.5, -0.2]} b={[0.012, 1.0, 0.012]} c="#e5e7eb" g={false} />)}
    {Array.from({ length: 5 }, (_, i) => <Kt key={'h' + i} p={[0, 0.1 + i * 0.22, -0.2]} b={[1.5, 0.012, 0.012]} c="#e5e7eb" g={false} />)}
    <Kt p={[0, 1.0, 0.02]} r={[-0.9, 0, 0]} b={[1.5, 0.5, 0.01]} c="#e5e7eb" op={0.5} g={false} />
    <FutbolTopu t={t} v="#fff" />
  </group>
)
const Madalya: N = ({ t, v }) => (
  <group position={[0, 0.65, 0]} rotation={[0, Math.sin(t * 1.4) * 0.4, 0]}>
    <Kt p={[-0.16, 0.6, -0.05]} r={[0, 0, 0.35]} b={[0.2, 0.8, 0.03]} c={v} />
    <Kt p={[0.16, 0.6, -0.05]} r={[0, 0, -0.35]} b={[0.2, 0.8, 0.03]} c="#dc2626" />
    <Sl r={[PI / 2, 0, 0]} rr={0.44} h={0.08} n={14} {...ALTIN} />
    <Sl p={[0, 0, 0.045]} r={[PI / 2, 0, 0]} rr={0.34} h={0.02} n={14} c="#fcd34d" e="#a16207" ei={0.3} />
    <Gm geo={cek('yildiz-k', () => yildizSekil(5, 0.22, 0.09), 0.04, 0.01)} p={[0, 0, 0.07]} {...ALTIN} ei={0.6} />
  </group>
)

// ════════════════ soru + yedek ════════════════
export const SoruIsareti: React.FC<{ v: string; t: number }> = ({ v, t }) => (
  <group position={[0, 0.95, 0]} rotation={[0, Math.sin(t * 1.1) * 0.5, 0]}>
    <Tr p={[0, 0.32, 0]} r={[0, 0, -1.05]} rr={0.32} t={0.11} n={6} k={14} arc={4.3} c={v} ei={0.35} />
    <Kt p={[0.07, -0.06, 0]} r={[0, 0, 0.5]} b={[0.2, 0.26, 0.2]} c={v} ei={0.35} />
    <Kt p={[0, -0.24, 0]} b={[0.2, 0.22, 0.2]} c={v} ei={0.35} />
    <Kr p={[0, -0.6, 0]} rr={0.13} c={v} ei={0.35} />
  </group>
)
const Yedek: N = ({ t, v }) => (
  <group position={[0, 0.9, 0]} rotation={[0, t * 0.8, 0]}>
    <Ok rr={0.55} s={[0.8, 1.2, 0.8]} c={v} ei={0.35} ro={0.3} />
    <Ok rr={0.6} s={[0.82, 1.22, 0.82]} c="#ffffff" op={0.25} g={false} />
    <Hale c={v} s={2.4} o={0.35} />
  </group>
)

export const NESNE: Record<string, N> = {
  telefon: Telefon, mesaj: Mesaj, bilgisayar: Bilgisayar, robot: Robot, internet: Internet, kamera: Kamera, mikrofon: Mikrofon,
  'oyun-kolu': OyunKolu, saat: Saat, takvim: Takvim, ampul: Ampul, kilit: Kilit, anahtar: Anahtar, zarf: Zarf, kitap: Kitap, ev: Ev,
  araba: Araba, ucak: Ucak, gemi: Gemi, harita: Harita, para: Para, altin: Altin, cuzdan: Cuzdan, 'kredi-karti': KrediKarti,
  'grafik-yukari': GrafikYukari, 'grafik-asagi': GrafikAsagi, hediye: Hediye, kupa: Kupa, tac: Tac, kalp: Kalp, gozyasi: Gozyasi, beyin: Beyin,
  goz: Goz, uyari: Uyari, ates: Ates, bomba: Bomba, kahve: Kahve, cay: Cay, ekmek: Ekmek, tencere: Tencere, roket: Roket, gezegen: Gezegen,
  dunya: Dunya, yildiz: Yildiz, uydu: Uydu, teleskop: Teleskop, dna: Dna, mikroskop: Mikroskop,
  virus: Virus, ay: Ay, 'kum-saati': KumSaati, buz: Buz, piramit: Piramit, kilic: Kilic, kale: Kale, mum: Mum, kurukafa: Kurukafa,
  hayalet: Hayalet, 'kar-tanesi': KarTanesi, simsek: Simsek, agac: Agac, dag: Dag, 'su-damlasi': SuDamlasi, 'futbol-topu': FutbolTopu,
  duduk: Duduk, stadyum: Stadyum, 'kirmizi-kart': KirmiziKart, 'gol-agi': GolAgi, madalya: Madalya,
}

/** ad → nesne; bilinmeyen ad için kristal yedek (yanında 2B ikon etiketi Uretim3D'de) */
export const Nesne: React.FC<{ ad?: string | null; t: number; v: string }> = ({ ad, t, v }) => {
  if (!ad) return <SoruIsareti v={v} t={t} />
  const C = NESNE[ad] ?? Yedek
  return <C t={t} v={v} />
}
export const nesneVar = (ad?: string | null) => !!ad && !!NESNE[ad]
export { Dd }
