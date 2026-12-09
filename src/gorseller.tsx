// Üretim kanallarının animasyonlu görselleri — hepsi kodla çizilir (lisans derdi yok); yalnız 12 NASA'nın kamu malı fotoğraflarını kullanır.
// Videoda EMOJİ YOK (28 Kas ekip kuralı): simgeler SVG/CSS ile.
// Her kanal: arka (sürekli zemin) + parcalar (sahne başına bir çizim) + ust (isteğe bağlı, sahnelerin üstünde: titreme/vinyet).
// Sahne geçiş zamanları sec.py'den (hepsi.json → sahne). a('kelime') o kelimenin sahne içindeki zamanını verir:
// alt ipuçları (hap, damga) konuşmaya kilitlenir; kelime bulunamazsa yedek süreye düşer.
// Yerleşim: üst 250 px kanca bandı; içerik 300-1300; altyazı ~1440 (10'da 1115); en alt künye + ilerleme.
import React from 'react'
import { Img, random, spring, staticFile } from 'remotion'
import type { IkonAyar } from './ikon'

export type Ctx = { t: number; tv: number; frame: number; sure: number; an: (k: string, yedek: number, sonra: number) => number }
export type A = (k: string, yedek?: number) => number
export type Parca = (lt: number, c: Ctx, a: A) => React.ReactNode
export type KanalGorsel = {
  renk: string
  arka: (c: Ctx) => React.ReactNode
  parcalar: Parca[]
  ust?: (c: Ctx) => React.ReactNode
  altyaziY?: number
  ikon?: IkonAyar   // kelimede beliren görsel (src/ikon): kapat, dışla, ekle, yer
}

export const tr = (s: string) => s.toLocaleUpperCase('tr-TR')
export const kl = (x: number) => Math.max(0, Math.min(1, x))
export const lin = (t: number, a: number, b: number) => kl((t - a) / (b - a))
export const yumusak = (x: number) => 1 - Math.pow(1 - kl(x), 3)
export const pop = (t: number, d = 0, sert = false) =>
  t < d ? 0 : spring({ frame: Math.round((t - d) * 30), fps: 30,
    config: sert ? { damping: 9, stiffness: 240, mass: 0.6 } : { damping: 13, stiffness: 170, mass: 0.7 } })
export const say = (lt: number, d: number, hedef: number, sure = 1.2) => Math.round(hedef * yumusak(lin(lt, d, d + sure)))
const ortala: React.CSSProperties = { display: 'flex', alignItems: 'center', justifyContent: 'center' }
export const yz = (px: number, renk = '#fff', ek: React.CSSProperties = {}): React.CSSProperties =>
  ({ fontSize: px, fontWeight: 900, color: renk, lineHeight: 1.06, textAlign: 'center', letterSpacing: -0.5, ...ek })

// ─────────────────────────── ortak parçalar ───────────────────────────
export const Orta: React.FC<{ y: number; x?: number; p?: number; children: React.ReactNode }> = ({ y, x, p = 1, children }) => (
  <div style={{ position: 'absolute', top: y, left: x ?? 0, right: x === undefined ? 0 : undefined, display: 'flex',
    justifyContent: x === undefined ? 'center' : 'flex-start', opacity: kl(p * 1.6), transform: `scale(${0.55 + 0.45 * p})`,
    transformOrigin: x === undefined ? '50% 50%' : '0% 50%' }}>{children}</div>
)

export const Hap: React.FC<{ y: number; x?: number; p: number; bg: string; renk?: string; px?: number; children: React.ReactNode }> =
  ({ y, x, p, bg, renk = '#fff', px = 50, children }) => (
    <Orta y={y} x={x} p={p}>
      <div lang="tr" style={{ ...yz(px, renk), background: bg, padding: `${Math.round(px * 0.36)}px ${Math.round(px * 0.75)}px`,
        borderRadius: Math.round(px * 0.9), maxWidth: 940, boxShadow: '0 14px 34px rgba(0,0,0,.35)' }}>{children}</div>
    </Orta>
  )

export const Damga: React.FC<{ y: number; x?: number; p: number; renk: string; don?: number; px?: number; zemin?: string; children: React.ReactNode }> =
  ({ y, x, p, renk, don = -7, px = 64, zemin = 'rgba(0,0,0,.3)', children }) => (
    <div style={{ position: 'absolute', top: y, left: x ?? 0, right: x === undefined ? 0 : undefined, display: 'flex',
      justifyContent: 'center', opacity: kl(p * 2.5) }}>
      <div lang="tr" style={{ ...yz(px, renk), border: `${Math.round(px / 7)}px solid ${renk}`, borderRadius: 16,
        padding: `${Math.round(px * 0.2)}px ${Math.round(px * 0.45)}px`, transform: `rotate(${don}deg) scale(${2 - Math.min(p, 1.15)})`,
        background: zemin }}>{children}</div>
    </div>
  )

export const Sira: React.FC<{ n: number; p: number; renk: string }> = ({ n, p, renk }) => (
  <div style={{ position: 'absolute', left: 60, top: 300, width: 120, height: 120, borderRadius: 999, background: renk, ...ortala,
    ...yz(72), transform: `scale(${p})`, boxShadow: '0 10px 30px rgba(0,0,0,.35)' }}>{n}</div>
)

const YildizSimge: React.FC<{ boy?: number }> = ({ boy = 44 }) => (
  <svg width={boy} height={boy} viewBox="0 0 24 24">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="#fde047" />
  </svg>
)

export const Tik: React.FC<{ boy?: number; renk?: string }> = ({ boy = 64, renk = '#14b8a6' }) => (
  <svg width={boy} height={boy} viewBox="0 0 64 64">
    <circle cx={32} cy={32} r={30} fill={renk} />
    <path d="M18 33 L28 43 L47 22" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

// Sahne yöneticisi: anahtar kelime gelince yeni sahne (yumuşak geçiş, eski sahne büyüyerek söner).
export const Sahneler: React.FC<{ g: KanalGorsel; c: Ctx; sahne: number[]; bas: number }> = ({ g, c, sahne, bas }) => {
  const baslar = [-bas, ...sahne]
  const son = g.parcalar.length - 1
  let i = 0
  for (let j = 0; j < sahne.length; j++) if (c.tv >= sahne[j]) i = j + 1
  i = Math.min(i, son)
  const ciz = (k: number) => {
    const b = baslar[k]
    const a: A = (s, y = 1.2) => c.an(s, b + y, b - 0.3) - b
    return g.parcalar[k](c.tv - b, c, a)
  }
  const lt = c.tv - baslar[i]
  const gecis = i === 0 ? 1 : kl(lt / 0.3)
  const giris = i === 0 ? 1 : pop(lt, 0)
  return (
    <>
      {gecis < 1 && (
        <div style={{ position: 'absolute', inset: 0, opacity: 1 - gecis, transform: `scale(${1 + 0.06 * gecis})` }}>{ciz(i - 1)}</div>
      )}
      <div style={{ position: 'absolute', inset: 0, opacity: gecis, transform: `scale(${0.94 + 0.06 * giris})` }}>{ciz(i)}</div>
    </>
  )
}

// ─────────────────────────── 06 · Bunu Biliyor muydun? ───────────────────────────
// 2. sürüm çizimler (3 Ara gece, ekip 6 notu: "animasyonları görsel/grafik olarak daha kaliteli yap"):
// degrade gövde + gölge + parlama, incelen kollar ve vantuzlar, cam kavanoz ve akan bal, kafesli kule + termometre.
const KALP = 'M 0 -6 C 0 -16 -16 -16 -16 -4 C -16 6 -4 12 0 18 C 4 12 16 6 16 -4 C 16 -16 0 -16 0 -6 Z'
const Tanim6: React.FC = () => (
  <defs>
    <radialGradient id="k6govde" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffc2ff" /><stop offset="0.45" stopColor="#e05be8" /><stop offset="1" stopColor="#8e1aa8" /></radialGradient>
    <linearGradient id="k6kol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d946ef" /><stop offset="1" stopColor="#a21caf" /></linearGradient>
    <filter id="k6par" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="9" /></filter>
    <filter id="k6yum" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14" /></filter>
    <linearGradient id="k6bal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fcd34d" /><stop offset="0.5" stopColor="#f59e0b" /><stop offset="1" stopColor="#b45309" /></linearGradient>
    <linearGradient id="k6cam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="rgba(255,255,255,.34)" /><stop offset="0.25" stopColor="rgba(255,255,255,.08)" /><stop offset="0.8" stopColor="rgba(255,255,255,.04)" /><stop offset="1" stopColor="rgba(255,255,255,.26)" /></linearGradient>
    <pattern id="k6kare" width="36" height="36" patternUnits="userSpaceOnUse"><rect width="36" height="36" fill="#dc2626" /><rect width="18" height="18" fill="#fff" opacity=".85" /><rect x="18" y="18" width="18" height="18" fill="#fff" opacity=".85" /></pattern>
    <linearGradient id="k6kule" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3b5998" /><stop offset="0.5" stopColor="#1e3a6e" /><stop offset="1" stopColor="#0f2147" /></linearGradient>
    <pattern id="k6kafes" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M 0 0 L 22 22 M 22 0 L 0 22" stroke="rgba(147,197,253,.45)" strokeWidth="2" /></pattern>
    <linearGradient id="k6kum" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6d58a" /><stop offset="1" stopColor="#c99645" /></linearGradient>
  </defs>
)
const Ahtapot: React.FC<{ t: number; kalp?: number; mavi?: boolean }> = ({ t, kalp = 0, mavi = false }) => {
  const kollar = Array.from({ length: 8 }, (_, i) => {
    const x0 = 156 + i * 29.5, dx = (i - 3.5) * 34
    return Array.from({ length: 9 }, (_, k) => [
      x0 + (dx * k) / 8 + Math.sin(t * 3 + i * 0.9 + k * 0.62) * 3.4 * k,
      262 + k * 34 - Math.max(0, k - 6) * Math.sin(t * 2.4 + i) * 10,
    ])
  })
  const kanRenk = mavi ? '#2563eb' : '#ef4444'
  return (
    <g>
      <Tanim6 />
      <ellipse cx={260} cy={548} rx={210} ry={22} fill="rgba(0,0,0,.25)" filter="url(#k6yum)" />
      {kollar.map((pts, i) => (
        <g key={i}>
          {pts.slice(1).map(([x, y], k) => (
            <line key={k} x1={pts[k][0]} y1={pts[k][1]} x2={x} y2={y} stroke="#86198f" strokeWidth={36 - k * 3.4} strokeLinecap="round" />
          ))}
          {pts.slice(1).map(([x, y], k) => (
            <line key={`i${k}`} x1={pts[k][0]} y1={pts[k][1]} x2={x} y2={y} stroke="url(#k6kol)" strokeWidth={28 - k * 2.8} strokeLinecap="round" />
          ))}
          {pts.slice(2, 8).map(([x, y], k) => (
            <circle key={`v${k}`} cx={x + (i < 4 ? 6 : -6)} cy={y + 4} r={6 - k * 0.6} fill="#fbcfe8" stroke="#be185d" strokeWidth={1.5} />
          ))}
        </g>
      ))}
      <path d="M 110 230 C 100 90 180 30 260 30 C 340 30 420 90 410 230 C 405 300 340 330 260 330 C 180 330 115 300 110 230 Z" fill="url(#k6govde)" />
      {[[180, 120, 14], [330, 100, 10], [365, 180, 12], [150, 190, 9], [300, 60, 8]].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="rgba(134,25,143,.28)" />
      ))}
      <ellipse cx={200} cy={92} rx={54} ry={28} fill="rgba(255,255,255,.42)" transform="rotate(-18 200 92)" />
      <ellipse cx={186} cy={290} rx={22} ry={12} fill="rgba(251,113,133,.55)" /><ellipse cx={334} cy={290} rx={22} ry={12} fill="rgba(251,113,133,.55)" />
      {[205, 315].map((x, i) => (
        <g key={i}>
          <ellipse cx={x} cy={252} rx={32} ry={34} fill="#fff" stroke="#86198f" strokeWidth={4} />
          <circle cx={x + 4 + Math.sin(t) * 6} cy={258} r={16} fill="#111827" />
          <circle cx={x + 10 + Math.sin(t) * 6} cy={250} r={6} fill="#fff" />
        </g>
      ))}
      <path d="M 238 300 Q 260 316 282 300" stroke="#701a75" strokeWidth={6} fill="none" strokeLinecap="round" />
      {[[190, 165], [260, 135], [330, 165]].map(([x, y], i) => {
        const s = kl(kalp * 1.3 - i * 0.2) * (1 + 0.16 * Math.abs(Math.sin(t * 5 + i)))
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <path transform={`scale(${2.6 * s})`} d={KALP} fill={kanRenk} opacity={0.6} filter="url(#k6par)" />
            <path transform={`scale(${2 * s})`} d={KALP} fill={kanRenk} stroke="#fff" strokeWidth={2.4} />
            <ellipse cx={-10 * s} cy={-12 * s} rx={7 * s} ry={4 * s} fill="rgba(255,255,255,.6)" />
          </g>
        )
      })}
      {Array.from({ length: 5 }, (_, i) => {
        const u = (t * 0.35 + i / 5) % 1
        return <circle key={i} cx={420 + Math.sin(t * 2 + i * 2) * 12 + i * 8} cy={300 - u * 300} r={6 + i * 2} fill="rgba(255,255,255,.12)"
          stroke="rgba(255,255,255,.6)" strokeWidth={2} opacity={1 - u} />
      })}
    </g>
  )
}

const Kavanoz: React.FC<{ t: number }> = ({ t }) => {
  const damla = (t * 0.55) % 1
  return (
    <g>
      <Tanim6 />
      <ellipse cx={200} cy={478} rx={150} ry={18} fill="rgba(0,0,0,.35)" filter="url(#k6yum)" />
      <defs><clipPath id="kv"><path d="M 88 150 Q 70 170 70 220 L 70 410 Q 70 470 130 470 L 270 470 Q 330 470 330 410 L 330 220 Q 330 170 312 150 Z" /></clipPath></defs>
      <g clipPath="url(#kv)">
        <rect x={60} y={140} width={280} height={340} fill="rgba(255,255,255,.06)" />
        <path d={`M 60 ${205 + Math.sin(t * 2) * 6} Q 200 ${180 + Math.sin(t * 2 + 1) * 10} 340 205 L 340 480 L 60 480 Z`} fill="url(#k6bal)" />
        {Array.from({ length: 7 }, (_, i) => {
          const u = (t * 0.12 + i / 7) % 1
          return <circle key={i} cx={100 + random(`kb${i}`) * 200} cy={460 - u * 240} r={4 + random(`kr${i}`) * 6} fill="rgba(255,240,180,.55)" />
        })}
        <rect x={60} y={140} width={280} height={340} fill="url(#k6cam)" />
      </g>
      <path d="M 88 150 Q 70 170 70 220 L 70 410 Q 70 470 130 470 L 270 470 Q 330 470 330 410 L 330 220 Q 330 170 312 150 Z" fill="none" stroke="rgba(255,255,255,.85)" strokeWidth={7} />
      <rect x={96} y={190} width={18} height={220} rx={9} fill="rgba(255,255,255,.45)" />
      <rect x={110} y={300} width={180} height={96} rx={14} fill="#fffbeb" stroke="#92400e" strokeWidth={5} />
      <rect x={120} y={310} width={160} height={76} rx={8} fill="none" stroke="#d97706" strokeWidth={2} strokeDasharray="6 5" />
      <text x={200} y={364} textAnchor="middle" fontSize={50} fontWeight={900} fill="#92400e">BAL</text>
      <path d="M 70 110 Q 200 70 330 110 L 342 158 Q 200 132 58 158 Z" fill="url(#k6kare)" stroke="#991b1b" strokeWidth={4} />
      <rect x={76} y={144} width={248} height={12} rx={6} fill="#78350f" />
      <path d={`M 140 154 Q 136 ${178 + damla * 30} 146 ${186 + damla * 40} Q 156 ${178 + damla * 30} 152 154 Z`} fill="#f59e0b" />
      <circle cx={146} cy={200 + damla * 220} r={9 * (1 - damla)} fill="#f59e0b" opacity={damla < 0.85 ? 1 : 0} />
      {[[350, 130], [44, 260], [360, 360]].map(([x, y], i) => {
        const p = (Math.sin(t * 3 + i * 2) + 1) / 2
        return <path key={i} transform={`translate(${x} ${y}) scale(${0.6 + p * 0.6})`} d="M 0 -18 L 5 -5 L 18 0 L 5 5 L 0 18 L -5 5 L -18 0 L -5 -5 Z" fill="#fde68a" opacity={0.4 + p * 0.6} />
      })}
    </g>
  )
}

const Kule: React.FC<{ uz?: number; sicak?: number }> = ({ uz = 0, sicak = 0 }) => (
  <g>
    <Tanim6 />
    <g transform={`translate(0 700) scale(1 ${1 + uz}) translate(0 -700)`}>
      <line x1={200} y1={4} x2={200} y2={84} stroke="#bfdbfe" strokeWidth={6} />
      <rect x={182} y={78} width={36} height={40} rx={4} fill="url(#k6kule)" stroke="#93c5fd" strokeWidth={4} />
      <path id="k6siluet" d="M 40 700 C 120 600 165 450 178 300 L 190 116 L 210 116 L 222 300 C 235 450 280 600 360 700 L 292 700 C 262 622 232 594 200 594 C 168 594 138 622 108 700 Z" fill="url(#k6kule)" />
      <path d="M 40 700 C 120 600 165 450 178 300 L 190 116 L 210 116 L 222 300 C 235 450 280 600 360 700 L 292 700 C 262 622 232 594 200 594 C 168 594 138 622 108 700 Z" fill="url(#k6kafes)" />
      <path d="M 40 700 C 120 600 165 450 178 300 L 190 116 L 210 116 L 222 300 C 235 450 280 600 360 700 L 292 700 C 262 622 232 594 200 594 C 168 594 138 622 108 700 Z" fill="none" stroke="#93c5fd" strokeWidth={4} />
      <rect x={156} y={288} width={88} height={20} rx={3} fill="#0f2147" stroke="#93c5fd" strokeWidth={4} />
      <rect x={110} y={468} width={180} height={24} rx={3} fill="#0f2147" stroke="#93c5fd" strokeWidth={4} />
      {Array.from({ length: 14 }, (_, i) => (
        <circle key={i} cx={130 + (i % 7) * 23} cy={i < 7 ? 480 : 298} r={3} fill="#fde68a" opacity={0.5 + 0.5 * Math.sin(i + uz * 400)} />
      ))}
    </g>
    {sicak > 0.05 && [0, 1, 2].map((i) => (
      <path key={i} d={`M ${120 + i * 80} 300 q 10 -20 0 -40 q -10 -20 0 -40 q 10 -20 0 -40`} stroke="rgba(254,240,138,.5)" strokeWidth={5} fill="none"
        opacity={sicak * (0.5 + 0.5 * Math.sin(uz * 900 + i))} />
    ))}
  </g>
)
const Termometre: React.FC<{ s: number }> = ({ s }) => (
  <svg width={130} height={520} viewBox="0 0 130 520">
    <rect x={40} y={10} width={50} height={420} rx={25} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={5} />
    <rect x={52} y={40 + (1 - s) * 340} width={26} height={340 * s + 60} rx={13} fill={s > 0.5 ? '#ef4444' : '#3b82f6'} />
    <circle cx={65} cy={460} r={52} fill={s > 0.5 ? '#ef4444' : '#3b82f6'} stroke="#cbd5e1" strokeWidth={5} />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={92} y={60 + i * 44} width={i % 2 ? 14 : 24} height={5} fill="#94a3b8" />)}
  </svg>
)

const M6 = '#0ea5e9'
const k06: KanalGorsel = {
  renk: M6,
  ikon: { yok: ['kalp'] },  // ahtapotun kalpleri zaten çizili
  arka: (c) => (
    <>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(130% 90% at 50% 20%,#1b5fc4 0%,#0b3478 45%,#051640 100%)' }} />
      {[0, 1, 2, 3].map((i) => (
        <div key={i} style={{ position: 'absolute', left: 80 + i * 250, top: -200, width: 160, height: 1700, transformOrigin: '50% 0%',
          transform: `rotate(${-16 + i * 9 + Math.sin(c.t * 0.5 + i) * 3}deg)`,
          background: 'linear-gradient(180deg,rgba(180,220,255,.20),rgba(180,220,255,0) 85%)', filter: 'blur(14px)',
          opacity: 0.55 + 0.45 * Math.sin(c.t * 0.8 + i * 1.7) }} />
      ))}
      {Array.from({ length: 26 }, (_, i) => {
        const r = 8 + random(`br${i}`) * 34, hiz = 40 + random(`bh${i}`) * 70
        const y = (((random(`by${i}`) * 2100 - c.t * hiz) % 2100) + 2100) % 2100 - 100
        const x = random(`bx${i}`) * 1080 + Math.sin(c.t * 0.9 + i) * 18
        const uzak = random(`bu${i}`) > 0.55
        return <div key={i} style={{ position: 'absolute', left: x, top: y, width: r, height: r, borderRadius: 999,
          background: 'radial-gradient(circle at 30% 30%,rgba(255,255,255,.55),rgba(255,255,255,.06) 60%)',
          border: '2px solid rgba(255,255,255,.35)', filter: uzak ? 'blur(3px)' : undefined, opacity: uzak ? 0.45 : 0.8 }} />
      })}
      {Array.from({ length: 8 }, (_, i) => {
        const boy = 120 + random(`qb${i}`) * 150
        const y = (((random(`qy${i}`) * 1900 - c.t * (20 + random(`qh${i}`) * 20)) % 1900) + 1900) % 1900
        return <div key={i} style={{ position: 'absolute', left: random(`qx${i}`) * 980, top: y, fontSize: boy, fontWeight: 900, color: 'rgba(255,255,255,.05)',
          transform: `rotate(${(random(`qr${i}`) - 0.5) * 40}deg)` }}>?</div>
      })}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(120% 100% at 50% 45%,rgba(0,0,0,0) 55%,rgba(0,0,0,.45) 100%)' }} />
    </>
  ),
  parcalar: [
    (lt, c) => (
      <Orta y={430} p={pop(lt, 0.1, true)}>
        <div style={{ width: 460, height: 460, borderRadius: 999, background: 'radial-gradient(circle at 35% 30%,#ffffff,#dbeafe 70%,#bfdbfe)', ...ortala,
          transform: `rotate(${Math.sin(c.t * 2) * 4}deg)`,
          boxShadow: '0 0 0 18px rgba(255,255,255,.16), 0 0 120px 30px rgba(125,211,252,.45), 0 30px 80px rgba(0,0,0,.4)' }}>
          <div style={yz(330, '#0c3a86', { textShadow: '0 8px 0 rgba(12,58,134,.18)' })}>?</div>
        </div>
      </Orta>
    ),
    (lt, c, a) => (
      <>
        <Sira n={1} p={pop(lt, 0.05)} renk={M6} />
        <Orta y={310} p={pop(lt, 0)}><svg width={640} height={690} viewBox="0 0 520 560"><Ahtapot t={c.t} kalp={pop(lt, a('kalbi', 0.8))} mavi={lt > a('mavi', 6)} /></svg></Orta>
        <Hap y={1010} p={pop(lt, a('kalbi', 0.8))} bg="#ef4444">3 KALP</Hap>
        <Hap y={1130} p={pop(lt, a('mavi', 6))} bg="#2563eb">KANI MAVİ</Hap>
      </>
    ),
    (lt, c, a) => (
      <>
        <svg style={{ position: 'absolute', left: 0, top: 640, opacity: pop(lt, 0.2) }} width={1080} height={460} viewBox="0 0 1080 460">
          <Tanim6 />
          <circle cx={880} cy={110} r={70} fill="#fde68a" opacity={0.85} />
          <circle cx={880} cy={110} r={130} fill="rgba(253,230,138,.25)" filter="url(#k6yum)" />
          <path d="M 60 360 L 260 90 L 460 360 Z" fill="#d8b36a" /><path d="M 260 90 L 460 360 L 330 360 Z" fill="#b18943" />
          <path d="M 560 360 L 700 170 L 840 360 Z" fill="#cfa85f" opacity={0.85} /><path d="M 700 170 L 840 360 L 750 360 Z" fill="#a67f3c" opacity={0.85} />
          <path d="M 0 360 Q 270 320 540 360 T 1080 350 L 1080 460 L 0 460 Z" fill="url(#k6kum)" />
        </svg>
        <Sira n={2} p={pop(lt, 0.05)} renk={M6} />
        <Orta y={320} p={pop(lt, 0)}><svg width={500} height={625} viewBox="0 0 400 500"><Kavanoz t={c.t} /></svg></Orta>
        <Hap y={1000} p={pop(lt, a('binlerce', 2.5))} bg="#0b1730">BİNLERCE YILLIK</Hap>
        <Hap y={1120} p={pop(lt, a('yenebilir', 4.5))} bg="#16a34a">HÂLÂ YENEBİLİR</Hap>
      </>
    ),
    (lt, c, a) => {
      const kis = a('kışın', 6.5)
      const sicak = lin(lt, 0.3, 2) * (1 - lin(lt, kis, kis + 0.8))
      return (
        <>
          <Sira n={3} p={pop(lt, 0.05)} renk={M6} />
          <div style={{ position: 'absolute', left: 0, top: 860, width: 1080, height: 200, opacity: 0.55,
            background: 'linear-gradient(180deg,rgba(15,33,71,0),rgba(15,33,71,.9))' }} />
          <svg style={{ position: 'absolute', left: 0, top: 900 }} width={1080} height={160} viewBox="0 0 1080 160">
            {Array.from({ length: 18 }, (_, i) => <rect key={i} x={i * 62} y={60 + random(`sk${i}`) * 60} width={56} height={160} fill="rgba(10,25,60,.85)" />)}
          </svg>
          <div style={{ position: 'absolute', left: 780, top: 300, width: 190, height: 190, borderRadius: 999,
            background: 'radial-gradient(circle,#fff7c2,#fde047 60%,#f59e0b)', boxShadow: '0 0 120px 50px rgba(253,224,71,.5)', opacity: sicak,
            transform: `scale(${0.8 + 0.2 * sicak}) rotate(${c.t * 20}deg)` }} />
          {lt > kis && Array.from({ length: 34 }, (_, i) => (
            <div key={i} style={{ position: 'absolute', left: random(`kx${i}`) * 1060,
              top: 300 + ((random(`ky${i}`) * 1000 + (lt - kis) * (90 + random(`kh${i}`) * 80)) % 1000), width: 10 + random(`ks${i}`) * 10,
              height: 10 + random(`ks${i}`) * 10, borderRadius: 99, background: '#fff', filter: random(`kb${i}`) > 0.6 ? 'blur(2px)' : undefined,
              opacity: 0.9 * lin(lt, kis, kis + 0.5) }} />
          ))}
          <div style={{ position: 'absolute', left: 150, top: 300, opacity: kl(pop(lt, 0) * 1.6) }}>
            <svg width={460} height={828} viewBox="0 0 400 720"><Kule uz={0.05 * sicak} sicak={sicak} /></svg>
          </div>
          <div style={{ position: 'absolute', left: 640, top: 470, opacity: kl(pop(lt, 0.3) * 1.6) }}><Termometre s={0.25 + 0.65 * sicak} /></div>
          <Hap y={700} x={780} p={pop(lt, a('santime', 3.5))} bg="#dc2626" px={56}>+15 CM</Hap>
          <Hap y={1180} p={pop(lt, kis)} bg="#2563eb">KIŞIN KISALIR</Hap>
        </>
      )
    },
    (lt, c, a) => (
      <>
        {[0, 1, 2].map((i) => {
          const p = pop(lt, i * 0.12)
          return (
            <div key={i} style={{ position: 'absolute', left: 60 + i * 330, top: 340, width: 300, height: 360, borderRadius: 34,
              background: 'linear-gradient(160deg,rgba(255,255,255,.22),rgba(255,255,255,.06))', border: '3px solid rgba(255,255,255,.55)',
              boxShadow: '0 24px 50px rgba(0,0,0,.35)', ...ortala, flexDirection: 'column',
              opacity: kl(p * 1.6), transform: `scale(${0.6 + 0.4 * p}) translateY(${Math.sin(c.t * 2 + i) * 6}px)` }}>
              <svg width={230} height={250} viewBox={['0 0 520 560', '0 0 400 500', '0 0 400 720'][i]}>
                {i === 0 ? <Ahtapot t={c.t} kalp={1} /> : i === 1 ? <Kavanoz t={c.t} /> : <Kule />}
              </svg>
              <div style={{ ...yz(54), marginTop: 6 }}>{i + 1}</div>
            </div>
          )
        })}
        <Orta y={790} p={pop(lt, 0.4)}><div style={yz(84, '#fff', { maxWidth: 940, textShadow: '0 6px 20px rgba(0,0,0,.4)' })}>HANGİSİNİ BİLİYORDUN?</div></Orta>
        <Hap y={1070} p={pop(lt, a('yorumlara', 1.6))} bg={M6}>YORUMLARA YAZ</Hap>
      </>
    ),
  ],
}

// ─────────────────────────── 07 · Tarihte Bugün ───────────────────────────
const MUREKKEP = '#3b2412', KIRMIZI = '#b91c1c'
const Bilgisayar: React.FC<{ satirlar: string[]; imlec: boolean }> = ({ satirlar, imlec }) => (
  <svg width={700} height={607} viewBox="0 0 600 520">
    <rect x={40} y={20} width={520} height={380} rx={30} fill="#d9ccb0" stroke={MUREKKEP} strokeWidth={6} />
    <rect x={85} y={60} width={430} height={290} rx={18} fill="#0c2410" />
    {satirlar.map((s, i) => (
      <text key={i} x={115} y={150 + i * 74} fontSize={58} fontWeight={800} fill="#4ade80" style={{ fontFamily: 'Consolas, monospace' }}>
        {s}{imlec && i === satirlar.length - 1 ? '_' : ''}
      </text>
    ))}
    <rect x={240} y={400} width={120} height={50} fill="#c9bb9c" stroke={MUREKKEP} strokeWidth={6} />
    <rect x={160} y={450} width={280} height={44} rx={10} fill="#d9ccb0" stroke={MUREKKEP} strokeWidth={6} />
  </svg>
)
const yaz = (metin: string, lt: number, d: number, hiz = 18) => metin.slice(0, Math.max(0, Math.floor((lt - d) * hiz)))

const Tugla: React.FC<{ satirlar: string[] }> = ({ satirlar }) => (
  <svg width={330} height={704} viewBox="0 0 300 640">
    <rect x={196} y={0} width={30} height={130} rx={12} fill="#1f1f1f" />
    <rect x={40} y={90} width={220} height={540} rx={40} fill="#2d2d2d" stroke="#111" strokeWidth={6} />
    <rect x={64} y={140} width={172} height={124} rx={10} fill="#a3b86c" stroke="#111" strokeWidth={4} />
    {satirlar.map((s, i) => (
      <text key={i} x={150} y={192 + i * 40} textAnchor="middle" fontSize={26} fontWeight={800} fill="#1f2a10" style={{ fontFamily: 'Consolas, monospace' }}>{s}</text>
    ))}
    {Array.from({ length: 12 }, (_, i) => (
      <rect key={i} x={76 + (i % 3) * 56} y={300 + Math.floor(i / 3) * 74} width={44} height={44} rx={10} fill="#4b4b4b" />
    ))}
  </svg>
)

const k07: KanalGorsel = {
  renk: KIRMIZI,
  ikon: { yok: ['bilgisayar', 'telefon'] },  // sahnede büyük çizimleri var
  arka: () => (
    <>
      <div style={{ position: 'absolute', inset: 0, background: '#ead9b5' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(0deg, rgba(120,80,30,.06) 0 2px, transparent 2px 46px)' }} />
    </>
  ),
  ust: (c) => (
    <>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(60,30,5,.5) 100%)' }} />
      {Array.from({ length: 16 }, (_, i) => {
        const f = Math.floor(c.frame / 3)
        return <div key={i} style={{ position: 'absolute', left: random(`dx${f}-${i}`) * 1080, top: random(`dy${f}-${i}`) * 1920,
          width: 2 + random(`ds${f}-${i}`) * 4, height: 2 + random(`dz${f}-${i}`) * 4, borderRadius: 9, background: 'rgba(60,30,5,.35)' }} />
      })}
    </>
  ),
  parcalar: [
    (lt) => (
      <>
        <Orta y={330} p={pop(lt, 0.1, true)}>
          <div style={{ width: 600, borderRadius: 28, background: '#fffaf0', boxShadow: '0 30px 60px rgba(60,30,5,.35)', overflow: 'hidden', transform: 'rotate(-3deg)' }}>
            <div style={{ background: KIRMIZI, ...yz(64), padding: '26px 0' }}>ARALIK</div>
            <div style={{ ...yz(330, MUREKKEP), paddingTop: 10 }}>3</div>
            <div style={{ ...yz(96, MUREKKEP), paddingBottom: 40 }}>1992</div>
          </div>
        </Orta>
        <Hap y={1030} p={pop(lt, 0.7)} bg={MUREKKEP}>TARİHTE BUGÜN</Hap>
      </>
    ),
    (lt, c, a) => (
      <>
        <Orta y={330} p={pop(lt, 0)}><Bilgisayar satirlar={lt > a('gönderdi', 4) ? ['GÖNDER...'] : ['>']} imlec={Math.floor(c.t * 2.5) % 2 === 0} /></Orta>
        <Hap y={990} p={pop(lt, 0.1)} bg={MUREKKEP} px={58}>NEIL PAPWORTH</Hap>
        <Hap y={1110} p={pop(lt, 0.5)} bg="#fffaf0" renk={MUREKKEP} px={40}>22 YAŞINDA · MÜHENDİS</Hap>
      </>
    ),
    (lt, c, a) => {
      const metin = 'MERRY CHRISTMAS'
      const y = yaz(metin, lt, 0, 22)
      return (
        <>
          <Orta y={330} p={1}><Bilgisayar satirlar={[y.slice(0, 6).trim(), y.slice(6)]} imlec={y.length < metin.length || Math.floor(c.t * 2.5) % 2 === 0} /></Orta>
          <Hap y={990} p={pop(lt, a('mutlu', 1.6))} bg={MUREKKEP} px={52}>= MUTLU NOELLER</Hap>
          <Damga y={1110} p={pop(lt, 0.8, true)} renk={KIRMIZI} zemin="rgba(255,250,240,.6)">DÜNYANIN İLK SMS'İ</Damga>
        </>
      )
    },
    (lt, c, a) => {
      const titre = lt < 0.9 ? Math.sin(c.t * 70) * 7 * (1 - lt / 0.9) : 0
      const ver = a('veremedi', 4)
      return (
        <>
          <div style={{ position: 'absolute', left: 375 + titre, top: 320, opacity: kl(pop(lt, 0) * 1.6) }}><Tugla satirlar={['MERRY', 'CHRISTMAS']} /></div>
          <Hap y={1060} p={pop(lt, 0.3)} bg={MUREKKEP} px={44}>RICHARD JARVIS · VODAFONE</Hap>
          <Damga y={560} p={pop(lt, ver, true)} renk={KIRMIZI} px={74} don={-10} zemin="rgba(255,250,240,.85)">CEVAP VEREMEDİ</Damga>
          <Hap y={1170} p={pop(lt, a('yazılamıyordu', 6))} bg="#fffaf0" renk={MUREKKEP} px={38}>1992: TELEFONDAN MESAJ YAZILAMIYORDU</Hap>
        </>
      )
    },
    (lt, c, a) => {
      const h = a('hepsi', 3)
      const soluk = 1 - 0.75 * lin(lt, h, h + 0.4)
      return (
        <>
          {Array.from({ length: 34 }, (_, i) => {
            const p = pop(lt, 0.05 + i * 0.06)
            const sol = random(`bs${i}`) > 0.5
            return (
              <div key={i} style={{ position: 'absolute', left: 30 + random(`bx${i}`) * 760, top: 300 + random(`by${i}`) * 940,
                width: 200 + random(`bw${i}`) * 120, height: 86, borderRadius: 30, borderBottomLeftRadius: sol ? 6 : 30,
                borderBottomRightRadius: sol ? 30 : 6, background: sol ? '#fffaf0' : '#d9f99d', boxShadow: '0 6px 14px rgba(60,30,5,.25)',
                opacity: kl(p * 1.5) * soluk, transform: `scale(${p})`, padding: '22px 24px', boxSizing: 'border-box' }}>
                <div style={{ height: 12, borderRadius: 6, background: 'rgba(59,36,18,.25)', width: '80%' }} />
                <div style={{ height: 12, borderRadius: 6, background: 'rgba(59,36,18,.18)', width: '55%', marginTop: 14 }} />
              </div>
            )
          })}
          {lt < h ? (
            <Hap y={620} p={pop(lt, 0.5)} bg={MUREKKEP} px={64}>HER GÜN MİLYARLARCA MESAJ</Hap>
          ) : (
            <Orta y={500} p={pop(lt, h)}>
              <div style={{ background: '#fffaf0', borderRadius: 36, padding: '40px 50px', boxShadow: '0 30px 60px rgba(60,30,5,.4)', width: 860, boxSizing: 'border-box' }}>
                <div lang="tr" style={yz(88, MUREKKEP)}>HEPSİ 2 KELİMEYLE BAŞLADI</div>
                <div style={{ ...yz(56, '#15803d'), marginTop: 24, fontFamily: 'Consolas, monospace' }}>MERRY CHRISTMAS</div>
              </div>
            </Orta>
          )}
        </>
      )
    },
  ],
}

// ─────────────────────────── 08 · Yapay Zekâ Gündemi ───────────────────────────
const TEAL = '#14b8a6'
const RepoKart: React.FC<{ y: number; p: number; n: number; ad: string; alt: string; yildiz: string }> = ({ y, p, n, ad, alt, yildiz }) => (
  <Orta y={y} p={p}>
    <div style={{ width: 940, borderRadius: 40, background: 'rgba(15,23,42,.92)', border: '3px solid rgba(45,212,191,.55)', padding: '34px 40px',
      boxSizing: 'border-box', boxShadow: '0 30px 80px rgba(0,0,0,.5)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        <div style={{ width: 100, height: 100, borderRadius: 26, background: 'linear-gradient(135deg,#0d9488,#2563eb)', ...ortala, ...yz(62), flexShrink: 0 }}>{n}</div>
        <div style={{ flex: 1 }}>
          <div style={yz(60, '#fff', { textAlign: 'left' })}>{ad}</div>
          <div lang="tr" style={yz(32, '#94a3b8', { textAlign: 'left', fontWeight: 800, marginTop: 8, letterSpacing: 0 })}>{alt}</div>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 24 }}>
        <YildizSimge /><span style={yz(42, '#fde047', { textAlign: 'left' })}>{yildiz}</span>
        <span style={yz(32, '#64748b', { textAlign: 'left', fontWeight: 800, letterSpacing: 0 })}>GitHub yıldızı</span>
      </div>
    </div>
  </Orta>
)
const Cip: React.FC<{ p: number; children: React.ReactNode }> = ({ p, children }) => (
  <div lang="tr" style={{ ...yz(40), background: 'rgba(20,184,166,.18)', border: `3px solid ${TEAL}`, borderRadius: 999, padding: '14px 30px',
    opacity: kl(p * 1.6), transform: `scale(${0.5 + 0.5 * p})` }}>{children}</div>
)

const k08: KanalGorsel = {
  renk: TEAL,
  arka: (c) => (
    <>
      <div style={{ position: 'absolute', inset: 0, background: '#050913' }} />
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(45,212,191,.08) 2px, transparent 2px), linear-gradient(90deg, rgba(45,212,191,.08) 2px, transparent 2px)',
        backgroundSize: '72px 72px', backgroundPosition: `0 ${c.t * 30}px` }} />
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 38%, rgba(37,99,235,.35), transparent 60%)' }} />
    </>
  ),
  parcalar: [
    (lt) => (
      <>
        <Hap y={380} p={pop(lt, 0.05)} bg={TEAL} px={46}>BU HAFTA</Hap>
        <Orta y={520} p={pop(lt, 0.2)}><div style={yz(100, '#fff', { maxWidth: 940 })}>3 AÇIK KAYNAK PROJE</div></Orta>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 840, display: 'flex', justifyContent: 'center', gap: 40 }}>
          {[1, 2, 3].map((n, i) => {
            const p = pop(lt, 0.5 + i * 0.15, true)
            return <div key={n} style={{ width: 220, height: 220, borderRadius: 44, background: 'linear-gradient(135deg,#0d9488,#2563eb)', ...ortala,
              ...yz(130), opacity: kl(p * 1.6), transform: `scale(${p})` }}>{n}</div>
          })}
        </div>
      </>
    ),
    (lt, c, a) => {
      const kes = a('kesme', 3.5), alt = a('altyazı', 4.2), ses = a('ses', 4.8)
      const playX = 30 + ((lt * 170) % 880)
      return (
        <>
          <RepoKart y={330} p={pop(lt, 0)} n={1} ad="FFmpeg Skill" alt="yapay zekâ ajanına video düzenleme" yildiz="13,9 bin" />
          <div style={{ position: 'absolute', left: 70, top: 650, width: 940, height: 280, borderRadius: 30, background: '#0b1220',
            border: '2px solid rgba(148,163,184,.25)', overflow: 'hidden', opacity: kl(pop(lt, 0.4) * 1.6) }}>
            {[0, 1, 2, 3].map((i) => {
              const ayir = i === 1 && lt > kes ? 1 : 0
              return (
                <React.Fragment key={i}>
                  <div style={{ position: 'absolute', left: 30 + i * 222, top: 30, width: ayir ? 96 : 206, height: 74, borderRadius: 12, background: i % 2 ? '#2563eb' : '#0d9488' }} />
                  {ayir ? <div style={{ position: 'absolute', left: 30 + i * 222 + 110, top: 30, width: 96, height: 74, borderRadius: 12, background: '#2563eb' }} /> : null}
                </React.Fragment>
              )
            })}
            {Array.from({ length: Math.min(8, Math.max(0, Math.floor((lt - alt) * 8))) }, (_, j) => (
              <div key={j} style={{ position: 'absolute', left: 30 + j * 112, top: 122, width: 96, height: 38, borderRadius: 8, background: '#fde047' }} />
            ))}
            {Array.from({ length: 58 }, (_, j) => {
              const ham = 10 + random(`w${j}`) * 50
              const h = ham + (32 - ham) * lin(lt, ses, ses + 0.6)
              return <div key={j} style={{ position: 'absolute', left: 30 + j * 15.3, top: 222 - h / 2, width: 9, height: h, borderRadius: 4, background: '#5eead4' }} />
            })}
            <div style={{ position: 'absolute', left: playX, top: 0, width: 4, height: 280, background: '#fff', boxShadow: '0 0 12px #fff' }} />
          </div>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 970, display: 'flex', justifyContent: 'center', gap: 22 }}>
            <Cip p={pop(lt, kes)}>KESME</Cip><Cip p={pop(lt, alt)}>ALTYAZI</Cip><Cip p={pop(lt, ses)}>SES AYARI</Cip>
          </div>
          <Hap y={1100} p={pop(lt, a('bulut', 6.5))} bg="#2563eb" px={42}>BULUT YOK · SENİN BİLGİSAYARINDA</Hap>
        </>
      )
    },
    (lt, c, a) => {
      const hata = a('hataları', 3.5), guv = a('güvenlik', 4.3)
      const tara = Math.floor(lt * 4) % 9
      return (
        <>
          <RepoKart y={330} p={pop(lt, 0)} n={2} ad="Open Code Review" alt="Alibaba · yapay zekâ kod incelemesi" yildiz="58 bin" />
          <div style={{ position: 'absolute', left: 70, top: 650, width: 940, height: 430, borderRadius: 30, background: '#0b1220',
            border: '2px solid rgba(148,163,184,.25)', padding: '25px 30px', boxSizing: 'border-box', opacity: kl(pop(lt, 0.4) * 1.6) }}>
            {Array.from({ length: 9 }, (_, i) => {
              const kirmizi = (i === 3 && lt > hata) || (i === 6 && lt > guv)
              return (
                <div key={i} style={{ position: 'relative', height: 42, display: 'flex', alignItems: 'center', gap: 14, borderRadius: 8,
                  background: kirmizi ? 'rgba(239,68,68,.28)' : i === tara ? 'rgba(45,212,191,.14)' : 'transparent', paddingLeft: 10 }}>
                  <span style={yz(24, '#475569', { width: 34, textAlign: 'right' })}>{i + 1}</span>
                  {Array.from({ length: 2 + Math.floor(random(`cl${i}`) * 3) }, (_, j) => (
                    <div key={j} style={{ height: 16, borderRadius: 8, width: 50 + random(`cw${i}-${j}`) * 150,
                      background: ['#38bdf8', '#a78bfa', '#5eead4', '#e2e8f0'][Math.floor(random(`cc${i}-${j}`) * 4)], opacity: 0.8 }} />
                  ))}
                  {kirmizi && <span lang="tr" style={{ ...yz(26, '#fff'), position: 'absolute', right: 12, background: '#ef4444', borderRadius: 8, padding: '4px 12px' }}>
                    {i === 3 ? 'HATA' : 'GÜVENLİK AÇIĞI'}</span>}
                </div>
              )
            })}
          </div>
        </>
      )
    },
    (lt, c, a) => {
      const satirlar: [string, number][] = [
        ['KENDİ BİLGİSAYARI VAR', a('kendi', 1.2)], ['FATURALARI TAKİP EDER', a('faturaları', 2.4)],
        ['ABONELİKLERİ İPTAL EDER', a('abonelikleri', 3.6)], ['ÖNCE SANA SORAR', a('sana', 5.2)],
      ]
      return (
        <>
          <RepoKart y={330} p={pop(lt, 0)} n={3} ad="nod" alt="n8n · kişisel yapay zekâ ajanı" yildiz="6,4 bin" />
          {satirlar.map(([m, d], i) => {
            const p = pop(lt, d)
            return (
              <div key={i} style={{ position: 'absolute', left: 90, top: 660 + i * 118, width: 900, height: 98, borderRadius: 26,
                background: 'rgba(15,23,42,.9)', border: '2px solid rgba(45,212,191,.35)', display: 'flex', alignItems: 'center', gap: 24,
                paddingLeft: 24, boxSizing: 'border-box', opacity: kl(p * 1.6), transform: `translateX(${(1 - p) * 120}px)` }}>
                <Tik boy={60} /><span lang="tr" style={yz(44, '#fff', { textAlign: 'left' })}>{m}</span>
              </div>
            )
          })}
        </>
      )
    },
    (lt, c, a) => (
      <>
        {['FFmpeg Skill', 'Open Code Review', 'nod'].map((m, i) => {
          const p = pop(lt, i * 0.1)
          return (
            <div key={i} style={{ position: 'absolute', left: 140, top: 340 + i * 120, width: 800, height: 96, borderRadius: 26,
              background: 'rgba(15,23,42,.9)', border: '2px solid rgba(45,212,191,.45)', display: 'flex', alignItems: 'center', gap: 22,
              paddingLeft: 26, boxSizing: 'border-box', opacity: kl(p * 1.6), transform: `scale(${0.7 + 0.3 * p})` }}>
              <div style={{ width: 62, height: 62, borderRadius: 16, background: 'linear-gradient(135deg,#0d9488,#2563eb)', ...ortala, ...yz(38) }}>{i + 1}</div>
              <span style={yz(48, '#fff', { textAlign: 'left' })}>{m}</span>
            </div>
          )
        })}
        <Damga y={760} p={pop(lt, 0.3, true)} renk="#2dd4bf" px={92} don={-6}>ÜCRETSİZ</Damga>
        <Damga y={950} p={pop(lt, a('açık', 1.1), true)} renk="#60a5fa" px={80} don={4}>AÇIK KAYNAK</Damga>
      </>
    ),
  ],
}

// ─────────────────────────── 09 · Gece Hikâyeleri (kurgu) ───────────────────────────
const Telefon: React.FC<{ titre?: number; children: React.ReactNode }> = ({ titre = 0, children }) => (
  <div style={{ width: 400, height: 780, borderRadius: 60, background: '#0b0b0f', border: '6px solid #2a2a33', padding: 16, boxSizing: 'border-box',
    transform: `translateX(${titre}px) rotate(${titre * 0.4}deg)`, boxShadow: '0 40px 100px rgba(0,0,0,.85), 0 0 60px rgba(96,165,250,.12)' }}>
    <div style={{ width: '100%', height: '100%', borderRadius: 46, background: 'linear-gradient(180deg,#141b2e,#0a0e18)', position: 'relative', overflow: 'hidden' }}>{children}</div>
  </div>
)
const Arayan: React.FC<{ durum: string; caliyor: boolean; sure?: string; dalga?: number; t: number }> = ({ durum, caliyor, sure, dalga = 0, t }) => (
  <>
    <div style={{ position: 'absolute', left: 102, top: 90, width: 160, height: 160, borderRadius: 999, background: '#334155', ...ortala }}>
      <svg width={100} height={100} viewBox="0 0 100 100"><circle cx={50} cy={36} r={22} fill="#94a3b8" /><path d="M 10 100 Q 50 46 90 100 Z" fill="#94a3b8" /></svg>
    </div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 290, ...yz(64) }}>ANNEM</div>
    <div lang="tr" style={{ position: 'absolute', left: 0, right: 0, top: 372, ...yz(34, '#94a3b8', { fontWeight: 800, letterSpacing: 0 }) }}>{sure ?? durum}</div>
    {dalga > 0 && (
      <div style={{ position: 'absolute', left: 52, right: 52, top: 470, height: 120, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {Array.from({ length: 14 }, (_, i) => {
          const h = 8 + dalga * 90 * Math.max(0, Math.sin(t * 1.6) ** 2) * (0.5 + 0.5 * Math.sin(i * 1.3 + t * 3))
          return <div key={i} style={{ width: 12, height: h, borderRadius: 6, background: '#60a5fa' }} />
        })}
      </div>
    )}
    {caliyor ? (
      <>
        <div style={{ position: 'absolute', left: 40, bottom: 70, width: 110, height: 110, borderRadius: 999, background: '#dc2626' }} />
        <div style={{ position: 'absolute', right: 40, bottom: 70, width: 110, height: 110, borderRadius: 999, background: '#16a34a',
          transform: `scale(${1 + 0.08 * Math.sin(t * 12)})` }} />
      </>
    ) : (
      <div style={{ position: 'absolute', left: 127, bottom: 70, width: 110, height: 110, borderRadius: 999, background: '#dc2626' }} />
    )}
  </>
)
const Kapi: React.FC<{ golgeX: number | null; isik?: number }> = ({ golgeX, isik = 1 }) => (
  <svg width={600} height={900} viewBox="0 0 600 900">
    <defs>
      <filter id="bl"><feGaussianBlur stdDeviation="8" /></filter>
      <clipPath id="serit"><rect x={110} y={810} width={380} height={60} /></clipPath>
    </defs>
    <rect x={90} y={40} width={420} height={800} fill="#0d0b0a" stroke="#2b2520" strokeWidth={10} />
    <rect x={110} y={60} width={380} height={766} fill="#1a1410" />
    <rect x={150} y={110} width={300} height={300} rx={8} fill="none" stroke="#2b2118" strokeWidth={8} />
    <rect x={150} y={460} width={300} height={320} rx={8} fill="none" stroke="#2b2118" strokeWidth={8} />
    <circle cx={440} cy={470} r={16} fill="#5b4a36" />
    <rect x={60} y={830} width={480} height={40} fill="#fde68a" opacity={0.4 * isik} filter="url(#bl)" />
    <rect x={110} y={826} width={380} height={16} fill="#fde68a" opacity={isik} />
    {golgeX !== null && (
      <g clipPath="url(#serit)">
        <rect x={golgeX} y={812} width={64} height={60} fill="#000" />
        <rect x={golgeX + 104} y={812} width={64} height={60} fill="#000" />
      </g>
    )}
    <rect x={0} y={842} width={600} height={58} fill="#07060a" />
  </svg>
)
const Balon: React.FC<{ y: number; p: number; ben?: boolean; children: React.ReactNode }> = ({ y, p, ben, children }) => (
  <div style={{ position: 'absolute', top: y, left: ben ? undefined : 70, right: ben ? 70 : undefined, opacity: kl(p * 1.6),
    transform: `scale(${0.6 + 0.4 * p})`, transformOrigin: ben ? '100% 50%' : '0% 50%' }}>
    <div lang="tr" style={{ ...yz(46, ben ? '#fff' : '#0f172a', { fontWeight: 800, letterSpacing: 0 }), background: ben ? '#2563eb' : '#e5e7eb',
      borderRadius: 34, borderBottomLeftRadius: ben ? 34 : 8, borderBottomRightRadius: ben ? 8 : 34, padding: '22px 34px', maxWidth: 700 }}>{children}</div>
  </div>
)

const k09: KanalGorsel = {
  renk: '#dc2626',
  ikon: { yok: ['telefon'] },  // telefon sahnenin kendisi
  arka: () => (
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 42%, #1b1f2e 0%, #07080d 55%, #000 100%)' }} />
  ),
  ust: (c) => {
    const f = random(`fl${Math.floor(c.frame / 2)}`)
    const sonuk = f < 0.06 ? 0.6 : f < 0.12 ? 0.25 : 0
    return (
      <>
        {Array.from({ length: 50 }, (_, i) => (
          <div key={i} style={{ position: 'absolute', left: random(`g${c.frame}-${i}`) * 1080, top: random(`h${c.frame}-${i}`) * 1920,
            width: 3, height: 3, background: 'rgba(255,255,255,.16)' }} />
        ))}
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 40%, rgba(0,0,0,.75) 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: '#000', opacity: sonuk }} />
      </>
    )
  },
  parcalar: [
    (lt, c, a) => {
      const acti = a('açtım', 2.6)
      const caliyor = lt > a('aradı', 1.4) - 0.2 && lt < acti
      const sn = Math.max(0, Math.floor(lt - acti))
      return (
        <>
          <Orta y={285} p={pop(lt, 0.05)}><div style={yz(150, '#f87171', { textShadow: '0 0 40px rgba(248,113,113,.7)' })}>03:17</div></Orta>
          <Orta y={470} p={pop(lt, 0.3)}>
            <Telefon titre={caliyor ? Math.sin(c.t * 60) * 7 : 0}>
              <Arayan t={c.t} caliyor={lt < acti} durum={lt < acti ? 'arıyor...' : ''} sure={lt >= acti ? `00:0${Math.min(sn, 9)}` : undefined} />
            </Telefon>
          </Orta>
        </>
      )
    },
    (lt, c, a) => {
      const kapat = a('kapattım', 1.6), yine = a('yine', 3.4)
      const caliyor = lt > yine
      return (
        <Orta y={330} p={1}>
          <Telefon titre={caliyor ? Math.sin(c.t * 60) * 7 : 0}>
            <Arayan t={c.t} caliyor={caliyor} dalga={lt < kapat ? 1 : 0}
              durum={caliyor ? 'yine arıyor...' : lt > kapat ? 'arama bitti' : ''} sure={lt < kapat ? `00:${String(4 + Math.floor(lt)).padStart(2, '0')}` : undefined} />
          </Telefon>
        </Orta>
      )
    },
    (lt, c, a) => {
      const yazi = 'KAPIYI AÇMA'
      const n = Math.max(0, Math.min(yazi.length, Math.floor((lt - 0.4) / 0.09)))
      const kapi = a('kapıya', 2.6)
      const kp = lin(lt, kapi, kapi + 1)
      return (
        <>
          <div style={{ position: 'absolute', left: 240, top: 330, opacity: 0.85 * kp }}><Kapi golgeX={null} isik={kp} /></div>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 560 - 240 * yumusak(kp), display: 'flex', justifyContent: 'center' }}>
            <div lang="tr" style={yz(140, '#dc2626', { textShadow: '0 0 40px rgba(220,38,38,.75)',
              transform: `translate(${(random(`jx${c.frame}`) - 0.5) * 8}px, ${(random(`jy${c.frame}`) - 0.5) * 8}px)` })}>{yazi.slice(0, n)}</div>
          </div>
        </>
      )
    },
    (lt, c, a) => {
      const golgeX = lt < 2.6 ? -80 + (lt / 2.6) * 640 : null
      const ara = a('aradım', 3.4), uyku = a('uykulu', 4.6), soyle = a('söyledim', 8), sus = a('sustu', 10.5)
      const balon = lt > uyku - 0.3
      return (
        <>
          <div style={{ position: 'absolute', left: 240, top: 330, opacity: balon ? 0.35 : 1 }}><Kapi golgeX={golgeX} /></div>
          <Hap y={1110} p={pop(lt, ara) * (balon ? 0 : 1)} bg="#1e293b" px={40}>ANNEMİ GERİ ARADIM</Hap>
          <Balon y={420} p={pop(lt, uyku)}>Oğlum, gecenin bu saatinde ne oldu?</Balon>
          <Balon y={640} p={pop(lt, soyle)} ben>Beni iki kere aradın!</Balon>
          <Balon y={820} p={pop(lt, sus)}>...</Balon>
        </>
      )
    },
    (lt, c, a) => {
      const g2 = a('gölge', 2.4)
      return (
        <>
          <Orta y={360} p={pop(lt, 0.05, true)}>
            <div lang="tr" style={{ ...yz(76, '#fff'), background: '#7f1d1d', borderRadius: 36, padding: '36px 44px', width: 900, boxSizing: 'border-box',
              boxShadow: '0 0 80px rgba(220,38,38,.45)' }}>TELEFONUM AKŞAMDAN BERİ KAPALI</div>
          </Orta>
          <div style={{ position: 'absolute', left: 330, top: 680, opacity: lin(lt, g2, g2 + 0.6), transform: 'scale(0.7)', transformOrigin: '50% 0%' }}>
            <Kapi golgeX={200} />
          </div>
        </>
      )
    },
  ],
}

// ─────────────────────────── 10 · İtiraf Odası (kurgu) — üstte hikâye, altta oyun ───────────────────────────
const PEMBE = '#ec4899'
const RENKLER = ['#f472b6', '#60a5fa', '#34d399', '#fde047', '#a78bfa', '#fb7185', '#38bdf8', '#4ade80', '#c084fc']
// İtiraf Odası 2. sürüm (3 Ara gece, ekip: "kısa ve kötü konu, tekrar yap") — "Babam 6 ay sahte işe gitti" (kurgu).
// Çizimler degrade + yumuşak gölge + ikincil hareketle (ekip 6 notu: "görsel olarak daha kaliteli").
const TEN = '#f1c09b', TEN2 = '#d99a74', SAC = '#3a2a22', TAKIM = '#1f3b63', TAKIM2 = '#2f5488'
const Golge: React.FC<{ cx: number; cy: number; rx: number; ry?: number; a?: number }> = ({ cx, cy, rx, ry = rx * 0.18, a = 0.28 }) => (
  <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`rgba(0,0,0,${a})`} filter="url(#yumusak)" />
)
const Tanimlar: React.FC = () => (
  <defs>
    <filter id="yumusak" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10" /></filter>
    <filter id="parilti" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="26" /></filter>
    <linearGradient id="gokSabah" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7cc4f5" /><stop offset="0.75" stopColor="#fde9b8" /></linearGradient>
    <linearGradient id="cimen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7bd389" /><stop offset="1" stopColor="#3f9d5a" /></linearGradient>
    <linearGradient id="tahta" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c98a52" /><stop offset="1" stopColor="#94582c" /></linearGradient>
    <linearGradient id="takim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={TAKIM2} /><stop offset="1" stopColor={TAKIM} /></linearGradient>
    <linearGradient id="deri" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9a5a30" /><stop offset="1" stopColor="#5f3417" /></linearGradient>
    <linearGradient id="para" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#a7e8bd" /><stop offset="1" stopColor="#5fbf86" /></linearGradient>
    <linearGradient id="zarfG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdf4dc" /><stop offset="1" stopColor="#ead7ad" /></linearGradient>
    <linearGradient id="cay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d2541c" /><stop offset="1" stopColor="#7a1f06" /></linearGradient>
    <radialGradient id="lamba" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="rgba(255,196,110,.75)" /><stop offset="1" stopColor="rgba(255,196,110,0)" /></radialGradient>
  </defs>
)
const Para: React.FC<{ x: number; y: number; don?: number; s?: number }> = ({ x, y, don = 0, s = 1 }) => (
  <g transform={`translate(${x},${y}) rotate(${don}) scale(${s})`}>
    <rect x={-120} y={-58} width={240} height={116} rx={10} fill="url(#para)" stroke="#2f7d52" strokeWidth={4} />
    <rect x={-104} y={-44} width={208} height={88} rx={6} fill="none" stroke="rgba(47,125,82,.55)" strokeWidth={3} />
    <circle cx={0} cy={0} r={30} fill="rgba(255,255,255,.45)" stroke="#2f7d52" strokeWidth={3} />
    <text x={0} y={11} textAnchor="middle" fontSize={30} fontWeight={900} fill="#1f5e3b">100</text>
    <text x={-78} y={-18} textAnchor="middle" fontSize={22} fontWeight={900} fill="#1f5e3b">100</text>
    <text x={78} y={34} textAnchor="middle" fontSize={22} fontWeight={900} fill="#1f5e3b">100</text>
  </g>
)
const Park: React.FC<{ t: number; saat: number }> = ({ t, saat }) => {
  const nefes = Math.sin(t * 2.1) * 2.5
  const kus = (x: number, f: number) => {
    const g = Math.max(0, Math.sin(t * 5 + f)) ** 6 * 14
    return (
      <g transform={`translate(${x},${560 + g * 0.2})`}>
        <Golge cx={0} cy={34} rx={34} a={0.18} />
        <ellipse cx={0} cy={10} rx={30} ry={20} fill="#9aa3b5" />
        <ellipse cx={-6} cy={6} rx={18} ry={12} fill="#b7bfcf" />
        <g transform={`rotate(${g * 2.4} 22 0)`}>
          <circle cx={26} cy={-6} r={12} fill="#8a93a7" />
          <circle cx={30} cy={-9} r={2.6} fill="#111" />
          <path d="M 37 -6 L 46 -3 L 37 0 Z" fill="#e0a43a" />
        </g>
        <path d="M 4 28 L 4 36 M 12 28 L 12 36" stroke="#d97706" strokeWidth={3} />
      </g>
    )
  }
  const ac = (saat % 12) / 12 * 360, dc = (saat % 1) * 360
  return (
    <svg width={960} height={700} viewBox="0 0 960 700">
      <Tanimlar />
      <rect x={0} y={0} width={960} height={700} rx={44} fill="url(#gokSabah)" />
      <circle cx={790} cy={150} r={130} fill="rgba(255,230,150,.55)" filter="url(#parilti)" />
      <circle cx={790} cy={150} r={62} fill="#fff3c2" />
      {[[60, 300, 90, 170], [170, 330, 70, 140], [610, 310, 80, 160], [700, 340, 120, 130], [850, 320, 70, 150]].map(([x, y, w, h], i) => (
        <rect key={i} x={x} y={y - h + 140} width={w} height={h} fill={`rgba(110,140,175,${0.28 + 0.06 * (i % 2)})`} />
      ))}
      <path d="M 0 470 Q 480 420 960 470 L 960 700 L 0 700 Z" fill="url(#cimen)" />
      <path d="M 280 700 Q 470 520 700 470 L 760 470 Q 560 540 470 700 Z" fill="rgba(240,220,170,.65)" />
      {/* ağaç */}
      <rect x={96} y={250} width={46} height={260} rx={14} fill="#7a4a2a" />
      <rect x={104} y={250} width={12} height={250} rx={6} fill="rgba(255,255,255,.12)" />
      {[[120, 220, 120], [60, 270, 80], [185, 265, 90], [120, 150, 90], [40, 200, 60], [200, 190, 70]].map(([x, y, r], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r} fill={['#2f8a4e', '#3fa461', '#37975a'][i % 3]} />
          <circle cx={x - r * 0.3} cy={y - r * 0.32} r={r * 0.45} fill="rgba(255,255,255,.12)" />
        </g>
      ))}
      {/* bank */}
      <Golge cx={500} cy={612} rx={250} a={0.3} />
      <rect x={300} y={360} width={400} height={30} rx={8} fill="url(#tahta)" />
      <rect x={300} y={402} width={400} height={30} rx={8} fill="url(#tahta)" />
      {/* baba (oturuyor, çanta dizlerinde) */}
      <g transform={`translate(0,${nefes})`}>
        <rect x={445} y={330} width={120} height={150} rx={40} fill="url(#takim)" />
        <path d="M 485 332 L 505 400 L 525 332 Z" fill="#f8fafc" />
        <path d="M 499 345 L 505 395 L 511 345 Z" fill="#b91c1c" />
        <circle cx={505} cy={265} r={62} fill={TEN} />
        <path d="M 445 255 Q 450 196 505 198 Q 560 196 566 250 Q 548 222 505 226 Q 466 224 445 255 Z" fill={SAC} />
        <circle cx={444} cy={272} r={12} fill={TEN2} /><circle cx={566} cy={272} r={12} fill={TEN2} />
        <path d="M 476 258 L 494 264" stroke={SAC} strokeWidth={6} strokeLinecap="round" />
        <path d="M 534 258 L 516 264" stroke={SAC} strokeWidth={6} strokeLinecap="round" />
        <circle cx={486} cy={280} r={6} fill="#1f2937" /><circle cx={524} cy={280} r={6} fill="#1f2937" />
        <path d="M 488 308 Q 505 300 522 308" stroke="#7c3f2a" strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>
      <rect x={300} y={444} width={400} height={28} rx={8} fill="url(#tahta)" />
      <rect x={440} y={460} width={150} height={40} rx={18} fill={TAKIM} />
      <rect x={455} y={490} width={36} height={110} rx={14} fill={TAKIM} /><rect x={540} y={490} width={36} height={110} rx={14} fill={TAKIM} />
      <ellipse cx={466} cy={602} rx={30} ry={13} fill="#111827" /><ellipse cx={565} cy={602} rx={30} ry={13} fill="#111827" />
      {[320, 680].map((x) => <rect key={x} x={x - 8} y={470} width={16} height={140} rx={6} fill="#374151" />)}
      {/* çanta dizlerinde */}
      <g transform={`translate(0,${nefes * 0.6})`}>
        <rect x={430} y={395} width={170} height={110} rx={14} fill="url(#deri)" stroke="#4a2810" strokeWidth={4} />
        <path d="M 488 395 Q 488 368 515 368 Q 542 368 542 395" stroke="#4a2810" strokeWidth={9} fill="none" />
        <rect x={505} y={428} width={22} height={14} rx={3} fill="#e0b04a" />
        <circle cx={445} cy={440} r={18} fill={TEN} /><circle cx={585} cy={440} r={18} fill={TEN} />
      </g>
      {kus(760, 0)}{kus(860, 1.7)}
      {/* saat */}
      <g transform="translate(150,96)">
        <circle r={74} fill="#fff" stroke="#1f2937" strokeWidth={9} />
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-3} y={-64} width={6} height={i % 3 ? 10 : 18} fill="#1f2937" transform={`rotate(${i * 30})`} />)}
        <rect x={-5} y={-38} width={10} height={44} rx={5} fill="#1f2937" transform={`rotate(${ac})`} />
        <rect x={-3} y={-56} width={6} height={62} rx={3} fill="#dc2626" transform={`rotate(${dc})`} />
        <circle r={8} fill="#1f2937" />
      </g>
      {Array.from({ length: 6 }, (_, i) => {
        const u = ((t * 0.18 + i / 6) % 1)
        return <ellipse key={i} cx={60 + i * 50 + Math.sin(t * 2 + i) * 30} cy={160 + u * 430} rx={12} ry={6} fill={['#e0a43a', '#c2410c', '#65a30d'][i % 3]}
          transform={`rotate(${u * 540 + i * 40} ${60 + i * 50 + Math.sin(t * 2 + i) * 30} ${160 + u * 430})`} opacity={u < 0.9 ? 1 : (1 - u) * 10} />
      })}
    </svg>
  )
}
const AksamEv: React.FC<{ t: number }> = ({ t }) => (
  <svg width={960} height={700} viewBox="0 0 960 700">
    <Tanimlar />
    <rect x={0} y={0} width={960} height={700} rx={44} fill="#5a2b1c" />
    <rect x={0} y={0} width={960} height={700} rx={44} fill="url(#lamba)" />
    <rect x={560} y={70} width={320} height={300} rx={16} fill="#0f1e45" stroke="#c9a46a" strokeWidth={14} />
    <circle cx={800} cy={150} r={40} fill="#fef3c7" /><circle cx={815} cy={140} r={36} fill="#0f1e45" />
    {[[610, 120], [660, 240], [740, 300], [700, 110], [840, 270]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={3 + (Math.sin(t * 3 + i) + 1) * 1.6} fill="#fff" />
    ))}
    <rect x={713} y={70} width={14} height={300} fill="#c9a46a" /><rect x={560} y={213} width={320} height={14} fill="#c9a46a" />
    <rect x={0} y={520} width={960} height={180} fill="#3b1a0f" />
    <rect x={0} y={510} width={960} height={22} fill="#7a3e22" />
    {/* çay */}
    <Golge cx={250} cy={520} rx={150} a={0.4} />
    <ellipse cx={250} cy={505} rx={150} ry={30} fill="#e5e7eb" /><ellipse cx={250} cy={498} rx={120} ry={20} fill="#f9fafb" />
    <path d="M 190 300 Q 175 360 210 400 Q 175 440 195 495 L 305 495 Q 325 440 290 400 Q 325 360 310 300 Z" fill="rgba(255,255,255,.35)" stroke="rgba(255,255,255,.8)" strokeWidth={5} />
    <path d="M 196 330 Q 186 370 214 402 Q 184 440 200 488 L 300 488 Q 316 440 286 402 Q 314 370 304 330 Z" fill="url(#cay)" />
    <path d="M 214 340 Q 206 370 222 396" stroke="rgba(255,255,255,.45)" strokeWidth={8} fill="none" strokeLinecap="round" />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M ${225 + i * 25} 290 q ${-18 + Math.sin(t * 2 + i) * 10} -40 0 -80 q ${18} -40 0 -80`}
        stroke="rgba(255,255,255,.35)" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.6 + 0.4 * Math.sin(t * 3 + i)} />
    ))}
  </svg>
)
const Kahve: React.FC<{ t: number }> = ({ t }) => (
  <svg width={720} height={620} viewBox="0 0 720 620">
    <Tanimlar />
    <Golge cx={360} cy={560} rx={250} a={0.35} />
    <ellipse cx={360} cy={540} rx={250} ry={46} fill="#f1f5f9" /><ellipse cx={360} cy={532} rx={210} ry={32} fill="#fff" />
    <path d="M 190 260 L 210 500 Q 360 560 510 500 L 530 260 Z" fill="#fafafa" stroke="#e2e8f0" strokeWidth={6} />
    <path d="M 528 300 Q 640 300 630 390 Q 620 470 512 450" stroke="#fafafa" strokeWidth={34} fill="none" />
    <ellipse cx={360} cy={262} rx={170} ry={40} fill="#6b3b1f" />
    <path d="M 360 285 C 330 250 300 270 330 290 L 360 312 L 390 290 C 420 270 390 250 360 285 Z" fill="#f5deb3" />
    <rect x={250} y={340} width={220} height={90} rx={16} fill="#16a34a" />
    <text x={360} y={400} textAnchor="middle" fontSize={44} fontWeight={900} fill="#fff">KAFE</text>
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M ${320 + i * 40} 200 q ${-20 + Math.sin(t * 2 + i) * 10} -45 0 -90 q 20 -45 0 -90`}
        stroke="rgba(255,255,255,.55)" strokeWidth={10} fill="none" strokeLinecap="round" />
    ))}
  </svg>
)
const Cuzdan: React.FC<{ n: number; t: number }> = ({ n, t }) => (
  <svg width={900} height={640} viewBox="0 0 900 640">
    <Tanimlar />
    <Golge cx={450} cy={590} rx={330} a={0.4} />
    <rect x={130} y={210} width={640} height={370} rx={40} fill="url(#deri)" />
    {Array.from({ length: Math.min(n, 9) }, (_, i) => <Para key={i} x={450 + (i % 3 - 1) * 26} y={250 - i * 9} don={(i % 3 - 1) * 6} s={1.5} />)}
    {n > 0 && (() => {
      const u = (t * 0.66) % 1
      return <g opacity={kl(1 - u)}><Para x={450} y={-40 + yumusak(u) * 260} don={-8 + u * 8} s={1.5} /></g>
    })()}
    <rect x={130} y={300} width={640} height={280} rx={40} fill="url(#deri)" />
    <rect x={150} y={320} width={600} height={240} rx={28} fill="none" stroke="rgba(255,220,170,.45)" strokeWidth={5} strokeDasharray="14 12" />
    <rect x={640} y={400} width={130} height={80} rx={20} fill="#4a2810" /><circle cx={690} cy={440} r={14} fill="#e0b04a" />
  </svg>
)
const Zarf: React.FC<{ ac: number; cik: number }> = ({ ac, cik }) => (
  <svg width={900} height={700} viewBox="0 0 900 700">
    <Tanimlar />
    <Golge cx={450} cy={640} rx={330} a={0.4} />
    <rect x={130} y={300} width={640} height={340} rx={20} fill="#d9c08f" />
    {[-2, -1, 0, 1, 2].map((k, i) => (
      <Para key={i} x={450 + k * 70 * cik} y={420 - cik * (230 - Math.abs(k) * 40)} don={k * 14 * cik} s={1.6} />
    ))}
    <path d="M 130 300 L 450 500 L 770 300 L 770 640 L 130 640 Z" fill="url(#zarfG)" stroke="#c9a66b" strokeWidth={4} />
    <path d="M 130 640 L 400 460 M 770 640 L 500 460" stroke="#d9bf8a" strokeWidth={4} />
    <g transform={`translate(0,300) scale(1,${1 - 2 * ac}) translate(0,-300)`}>
      <path d="M 130 300 L 450 520 L 770 300 Z" fill={ac > 0.5 ? '#e7d2a4' : '#f4e6c3'} stroke="#c9a66b" strokeWidth={4} />
    </g>
    <circle cx={450} cy={ac > 0.5 ? 300 : 512} r={30} fill="#b91c1c" opacity={kl(1 - ac * 2)} />
  </svg>
)
const NotKagidi: React.FC<{ metin: string; kalp: number }> = ({ metin, kalp }) => (
  <div style={{ width: 860, minHeight: 470, borderRadius: 18, transform: 'rotate(-2.5deg)', backgroundColor: '#fffdf5',
    backgroundImage: 'repeating-linear-gradient(180deg, transparent 0 92px, rgba(59,130,246,.28) 92px 95px), linear-gradient(180deg,#fffdf5,#f3e7c8)',
    boxShadow: '0 40px 80px rgba(0,0,0,.45)', padding: '58px 60px 50px', boxSizing: 'border-box', position: 'relative' }}>
    <div style={{ position: 'absolute', left: 340, top: -24, width: 180, height: 54, background: 'rgba(255,255,255,.6)', transform: 'rotate(2deg)',
      boxShadow: '0 4px 10px rgba(0,0,0,.12)' }} />
    <div lang="tr" style={{ fontSize: 74, fontWeight: 700, color: '#172554', lineHeight: 1.24, letterSpacing: 0,
      fontFamily: '"Segoe Print","Comic Sans MS",cursive', minHeight: 280, WebkitTextStroke: '1.5px #172554' }}>{metin}</div>
    <svg width={140} height={140} viewBox="-20 -20 40 40" style={{ position: 'absolute', right: 40, bottom: 26, transform: `scale(${kalp * (1 + 0.06 * Math.sin(kalp * 40))})` }}>
      <path d={KALP} fill="#e11d48" />
    </svg>
  </div>
)
const Oyun: React.FC<{ t: number }> = ({ t }) => {
  const ZEMIN = 560, HIZ = 430, ARA = 470, KX = 230, BOY = 90
  const ofs = t * HIZ
  const i0 = Math.max(0, Math.floor((ofs - 900) / ARA))
  let yuk = 0
  const engeller: { sx: number; eh: number; i: number }[] = []
  for (let i = i0; i < i0 + 5; i++) {
    const sx = 700 + i * ARA + random(`e${i}`) * 120 - ofs
    const eh = 70 + random(`eh${i}`) * 60
    engeller.push({ sx, eh, i })
    const u = 1 - ((sx + 35 - (KX + BOY / 2)) / 170) ** 2
    if (u > 0) yuk = Math.max(yuk, u * (eh + 90))
  }
  const skor = Math.max(0, Math.floor((ofs - 570) / ARA) + 1)
  const tepe = (x: number, k: number, a: number, b: number) => {
    let d = `M 0 730 L 0 ${a}`
    for (let px = 0; px <= 1080; px += 20) d += ` L ${px} ${(a + b * Math.sin((px + ofs * k) / 160) + b * 0.5 * Math.sin((px + ofs * k) / 70)).toFixed(1)}`
    return d + ' L 1080 730 Z'
  }
  return (
    <div style={{ position: 'absolute', left: 0, top: 1190, width: 1080, height: 730, overflow: 'hidden',
      background: 'linear-gradient(180deg,#7dd3fc 0%,#e0f2fe 80%)' }}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ position: 'absolute', top: 70 + i * 70, left: ((((i * 420 - ofs * 0.1) % 1400) + 1400) % 1400) - 200,
          width: 200, height: 64, borderRadius: 999, background: 'rgba(255,255,255,.9)' }} />
      ))}
      <svg width={1080} height={730} style={{ position: 'absolute', inset: 0 }}>
        <path d={tepe(0, 0.15, 400, 40)} fill="#bbf7d0" />
        <path d={tepe(0, 0.3, 470, 30)} fill="#86efac" />
      </svg>
      <div style={{ position: 'absolute', left: 0, top: ZEMIN, width: 1080, height: 730 - ZEMIN, background: '#a16207' }} />
      <div style={{ position: 'absolute', left: 0, top: ZEMIN, width: 1080, height: 28, background: '#22c55e',
        backgroundImage: 'repeating-linear-gradient(90deg, rgba(0,0,0,.08) 0 30px, transparent 30px 60px)', backgroundPosition: `${-ofs}px 0` }} />
      {engeller.map(({ sx, i }) => {
        const cx = sx - ARA / 2
        return cx > KX + 20 && cx < 1180 ? (
          <div key={`c${i}`} style={{ position: 'absolute', left: cx, top: ZEMIN - 250 + Math.sin(t * 4 + i) * 10, width: 50, height: 50, borderRadius: 999,
            background: '#fde047', border: '6px solid #eab308', boxSizing: 'border-box' }} />
        ) : null
      })}
      {engeller.map(({ sx, eh, i }) => (
        <div key={i} style={{ position: 'absolute', left: sx, top: ZEMIN - eh, width: 70, height: eh, borderRadius: '14px 14px 0 0', background: '#7c3aed',
          border: '5px solid #5b21b6', boxSizing: 'border-box' }} />
      ))}
      <div style={{ position: 'absolute', left: KX, top: ZEMIN - BOY - yuk, width: BOY, height: BOY, borderRadius: 20, background: PEMBE,
        border: '5px solid #be185d', boxSizing: 'border-box', transform: `rotate(${yuk > 5 ? (yuk / 2) % 360 : 0}deg)` }}>
        <div style={{ position: 'absolute', left: 46, top: 18, width: 20, height: 24, borderRadius: 6, background: '#fff' }} />
        <div style={{ position: 'absolute', left: 54, top: 24, width: 9, height: 12, borderRadius: 4, background: '#111' }} />
      </div>
      <div style={{ position: 'absolute', right: 30, top: 24, ...yz(46), WebkitTextStroke: '8px #0f172a', paintOrder: 'stroke fill' }}>SKOR {skor}</div>
    </div>
  )
}

const k10: KanalGorsel = {
  renk: PEMBE,
  ikon: { yok: ['zarf'] },  // zarf sahnesi var
  altyaziY: 1115,
  arka: (c) => (
    <>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(120% 80% at 50% 25%,#4c1d95 0%,#2e1065 55%,#12052e 100%)' }} />
      {Array.from({ length: 14 }, (_, i) => (
        <div key={i} style={{ position: 'absolute', left: (random(`b${i}`) * 1080 + c.t * (8 + i)) % 1080, top: 280 + random(`by${i}`) * 740,
          width: 10 + random(`bs${i}`) * 26, height: 10 + random(`bs${i}`) * 26, borderRadius: 999, background: 'rgba(244,114,182,.16)',
          filter: 'blur(2px)', opacity: 0.5 + 0.5 * Math.sin(c.t * 1.3 + i) }} />
      ))}
      <div style={{ position: 'absolute', left: 0, top: 1040, width: 1080, height: 150, background: '#000', borderTop: `6px solid ${PEMBE}` }} />
      <Oyun t={c.t} />
    </>
  ),
  parcalar: [
    (lt, c, a) => (
      <>
        <Orta y={300} p={pop(lt, 0.05)}>
          <div style={{ width: 930, borderRadius: 40, background: 'linear-gradient(180deg,#ffffff,#f3f4f6)', padding: '38px 44px', boxSizing: 'border-box',
            boxShadow: '0 30px 70px rgba(0,0,0,.45)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
              <div style={{ width: 92, height: 92, borderRadius: 999, background: `linear-gradient(135deg,${PEMBE},#8b5cf6)`, ...ortala, ...yz(54) }}>?</div>
              <div>
                <div style={yz(42, '#111827', { textAlign: 'left' })}>Anonim</div>
                <div style={yz(30, '#9ca3af', { textAlign: 'left', fontWeight: 800, letterSpacing: 0 })}>İtiraf Odası</div>
              </div>
            </div>
            <div lang="tr" style={yz(58, '#111827', { textAlign: 'left', fontWeight: 800, marginTop: 30, lineHeight: 1.18, letterSpacing: 0 })}>
              Babam 6 ay boyunca her sabah takım elbisesini giyip işe gitti.
            </div>
          </div>
        </Orta>
        <Damga y={760} p={pop(lt, a('yoktu', 4.2), true)} renk="#f9a8d4" px={66} don={-5}>AMA İŞİ YOKTU</Damga>
        <Hap y={925} p={pop(lt, a('salı', 6.5))} bg={PEMBE} px={40}>BİR SALI SABAHI ÖĞRENDİM</Hap>
      </>
    ),
    (lt, c, a) => {
      const saat = 9 + 3 * yumusak(lin(lt, a('öğlene', 6.2) - 1.2, a('öğlene', 6.2) + 1.6))
      return (
        <>
          <Orta y={290} p={pop(lt, 0)}><Park t={c.t} saat={saat} /></Orta>
          <Hap y={890} p={pop(lt, a('öğlene', 6.2))} bg={PEMBE} px={44}>ÖĞLENE KADAR KALKMADI</Hap>
        </>
      )
    },
    (lt, c, a) => {
      const b = a('bugün', 2.4)
      return (
        <>
          <Orta y={290} p={pop(lt, 0)}><AksamEv t={c.t} /></Orta>
          <div style={{ position: 'absolute', left: 430, top: 420, opacity: kl(pop(lt, b) * 1.6), transform: `scale(${0.6 + 0.4 * pop(lt, b)})`, transformOrigin: '0% 100%' }}>
            <div lang="tr" style={{ ...yz(50, '#111827', { fontWeight: 800, letterSpacing: 0 }), background: '#fff', borderRadius: 34, padding: '26px 36px',
              boxShadow: '0 18px 40px rgba(0,0,0,.4)', maxWidth: 520 }}>"Bugün çok yoğundu."</div>
            <div style={{ width: 0, height: 0, borderLeft: '22px solid transparent', borderRight: '22px solid transparent', borderTop: '30px solid #fff', marginLeft: 60 }} />
          </div>
          <Hap y={900} p={pop(lt, a('hiçbir', 5.2))} bg="#111827" px={44}>HİÇBİR ŞEY SÖYLEMEDİM</Hap>
        </>
      )
    },
    (lt, c, a) => (
      <>
        <Orta y={300} p={pop(lt, 0)}><Kahve t={c.t} /></Orta>
        <Hap y={830} p={pop(lt, 0.5)} bg="#16a34a" px={46}>YARI ZAMANLI İŞ</Hap>
        <Hap y={940} p={pop(lt, a('cuma', 2.2), true)} bg={PEMBE} px={42}>HER CUMA</Hap>
      </>
    ),
    (lt, c, a) => {
      const ay = a('aylar', 5.6), yeni = a('başladı', 8.4)
      return (
        <>
          <Orta y={300} p={pop(lt, 0)}><Cuzdan n={1 + Math.floor(lt * 0.66)} t={lt} /></Orta>
          <Hap y={900} p={pop(lt, a('sormadı', 1.6)) * (lt < ay ? 1 : 0)} bg="#111827" px={44}>BABAM HİÇ SORMADI</Hap>
          <Hap y={900} p={pop(lt, ay) * (lt < yeni ? 1 : 0)} bg={PEMBE} px={44}>AYLAR BÖYLE GEÇTİ</Hap>
          <Damga y={880} p={pop(lt, yeni, true)} renk="#86efac" px={62} don={-4}>YENİ İŞE BAŞLADI</Damga>
        </>
      )
    },
    (lt, c, a) => {
      const ac = yumusak(lin(lt, 0.3, 1.1)), cik = yumusak(lin(lt, a('içinde', 1.4), a('içinde', 1.4) + 1.2))
      return (
        <>
          <Orta y={300} p={pop(lt, 0)}><Zarf ac={ac} cik={cik} /></Orta>
          <Damga y={880} p={pop(lt, a('dokunmamış', 5.4), true)} renk="#fde047" px={58} don={-5}>TEK LİRASINA DOKUNMAMIŞ</Damga>
        </>
      )
    },
    (lt, c, a) => {
      const metin = 'Sen olmasaydın dayanamazdım, kızım.'
      const s0 = a('sen', 1.0), s1 = a('kızım', 3.2) + 0.5
      const n = Math.round(metin.length * lin(lt, s0 - 0.1, s1))
      return (
        <>
          <Orta y={330} p={pop(lt, 0)}><NotKagidi metin={metin.slice(0, n)} kalp={pop(lt, a('hâlâ', 4.4), true)} /></Orta>
          <Hap y={930} p={pop(lt, a('olsan', 6.6))} bg={PEMBE} px={46}>SEN OLSAN NE YAPARDIN?</Hap>
        </>
      )
    },
    (lt) => (
      <>
        <Orta y={330} p={1}><NotKagidi metin="Sen olmasaydın dayanamazdım, kızım." kalp={1} /></Orta>
        <Hap y={930} p={1} bg={PEMBE} px={46}>SEN OLSAN NE YAPARDIN?</Hap>
      </>
    ),
  ],
}

// ─────────────────────────── 11 · Para ve Girişim ───────────────────────────
const ALTIN = '#facc15', YESIL = '#22c55e'
const Kutu: React.FC<{ ad: string; renk: string; p: number; x: number }> = ({ ad, renk, p, x }) => (
  <div style={{ position: 'absolute', left: x, top: 380, width: 360, height: 500, borderRadius: 18, background: renk, boxShadow: '0 30px 60px rgba(0,0,0,.45)',
    border: '6px solid rgba(255,255,255,.85)', boxSizing: 'border-box', opacity: kl(p * 1.6), transform: `scale(${0.6 + 0.4 * p}) rotate(${x < 500 ? -4 : 4}deg)`,
    display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '40px 20px' }}>
    <div style={yz(ad.length > 10 ? 46 : 58, '#fff', { textShadow: '0 4px 0 rgba(0,0,0,.25)' })}>{ad}</div>
    <div style={{ marginTop: 46, width: 220, height: 220, borderRadius: 999, background: '#fff', position: 'relative' }}>
      {Array.from({ length: 9 }, (_, i) => (
        <div key={i} style={{ position: 'absolute', left: 50 + (i % 3) * 46, top: 50 + Math.floor(i / 3) * 46, width: 30, height: 30, borderRadius: 999, background: '#eab308' }} />
      ))}
    </div>
    <div style={{ ...yz(32, 'rgba(255,255,255,.85)', { fontWeight: 800, letterSpacing: 1 }), marginTop: 24 }}>SEÇİM 2008</div>
  </div>
)

const k11: KanalGorsel = {
  renk: YESIL,
  arka: (c) => (
    <>
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#03140c,#0b2e1d)' }} />
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(34,197,94,.06) 2px, transparent 2px)', backgroundSize: '100% 90px' }} />
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, opacity: 0.13 }}>
        <polyline fill="none" stroke={YESIL} strokeWidth={10} points={Array.from({ length: 28 }, (_, i) =>
          `${i * 40},${1700 - i * 22 - 70 * Math.sin(i * 0.9 + c.t) - random(`ch${i}`) * 60}`).join(' ')} />
      </svg>
    </>
  ),
  parcalar: [
    (lt, c, a) => (
      <>
        <Orta y={360} p={pop(lt, 0.05, true)}><div style={yz(260, ALTIN, { textShadow: '0 0 60px rgba(250,204,21,.35)' })}>2008</div></Orta>
        <Hap y={700} p={pop(lt, a('airbnb', 1))} bg="#fff" renk="#0b2e1d" px={64}>AIRBNB</Hap>
      </>
    ),
    (lt, c, a) => {
      const kimse = a('kimse', 1.4)
      return (
        <>
          <Orta y={330} p={pop(lt, 0, true)}>
            <div style={yz(200, '#ef4444', { transform: `translateX(${lt < 0.5 ? Math.sin(lt * 90) * 10 : 0}px)` })}>BORÇ</div>
          </Orta>
          {[0, 1, 2].map((i) => <Damga key={i} y={640 + (i % 2) * 40} x={60 + i * 330} p={pop(lt, kimse + i * 0.3, true)} renk="#ef4444" px={70} don={-12 + i * 9}>RED</Damga>)}
          <Hap y={960} p={pop(lt, kimse)} bg="#7f1d1d" px={46}>KİMSE YATIRIM YAPMIYOR</Hap>
        </>
      )
    },
    (lt, c, a) => (
      <>
        <Kutu ad="OBAMA O'S" renk="#1d4ed8" p={pop(lt, 0.05)} x={110} />
        <Kutu ad="CAP'N McCAIN'S" renk="#b91c1c" p={pop(lt, 0.25)} x={610} />
        <div style={{ position: 'absolute', left: 430, top: 780, width: 220, height: 220, borderRadius: 999, background: ALTIN, ...ortala,
          ...yz(84, '#0b2e1d'), transform: `scale(${pop(lt, a('kırk', 4.5), true)}) rotate(-10deg)`, boxShadow: '0 20px 50px rgba(0,0,0,.5)' }}>$40</div>
        <Hap y={1050} p={pop(lt, a('seçimin', 2.4))} bg="#0f172a" px={42}>SEÇİM ÖZEL KUTULARI</Hap>
      </>
    ),
    (lt, c, a) => (
      <>
        <Orta y={360} p={pop(lt, 0)}><div style={yz(44, '#86efac', { letterSpacing: 2 })}>YAKLAŞIK</div></Orta>
        <Orta y={430} p={pop(lt, 0)}><div style={yz(190, ALTIN, { textShadow: '0 0 60px rgba(250,204,21,.35)' })}>${say(lt, 0.1, 30000, 1.4).toLocaleString('tr-TR')}</div></Orta>
        <Orta y={720} p={pop(lt, a('borçlarını', 2.4))}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 22, background: 'rgba(34,197,94,.18)', border: `4px solid ${YESIL}`, borderRadius: 999, padding: '18px 40px' }}>
            <Tik boy={70} renk={YESIL} /><span lang="tr" style={yz(56)}>BORÇLAR ÖDENDİ</span>
          </div>
        </Orta>
      </>
    ),
    (lt, c, a) => (
      <>
        <Orta y={340} p={pop(lt, 0)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 34, background: 'rgba(255,255,255,.08)', border: '3px solid rgba(255,255,255,.25)',
            borderRadius: 40, padding: '34px 46px' }}>
            <div style={{ width: 170, height: 170, borderRadius: 999, background: '#334155', ...ortala }}>
              <svg width={110} height={110} viewBox="0 0 100 100"><circle cx={50} cy={36} r={22} fill="#94a3b8" /><path d="M 10 100 Q 50 46 90 100 Z" fill="#94a3b8" /></svg>
            </div>
            <div>
              <div style={yz(76, '#fff', { textAlign: 'left' })}>PAUL GRAHAM</div>
              <div style={yz(38, '#86efac', { textAlign: 'left', marginTop: 8 })}>YATIRIMCI</div>
            </div>
          </div>
        </Orta>
        <Hap y={680} p={pop(lt, a('fikrini', 1.6))} bg="#0f172a" px={48}>FİKRİNİ DEĞİŞTİRDİ</Hap>
        <Damga y={860} p={pop(lt, a('combinator', 3), true)} renk={YESIL} px={84} don={-5}>Y COMBINATOR</Damga>
      </>
    ),
    (lt, c, a) => {
      const d = a('ders', 4.6)
      const n = 24
      const noktalar = Array.from({ length: n }, (_, i) => [60 + i * 40, 500 - Math.pow(i / (n - 1), 2.2) * 400 - Math.sin(i * 1.7) * 18])
      const ciz = yumusak(lin(lt, 0.1, 1.8))
      const gor = noktalar.slice(0, Math.max(2, Math.ceil(n * ciz)))
      return (
        <>
          <svg width={1080} height={560} style={{ position: 'absolute', left: 0, top: 320 }}>
            <defs><linearGradient id="alan" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={YESIL} stopOpacity={0.45} /><stop offset="100%" stopColor={YESIL} stopOpacity={0} /></linearGradient></defs>
            <polygon fill="url(#alan)" points={`${gor[0][0]},540 ${gor.map((p) => p.join(',')).join(' ')} ${gor[gor.length - 1][0]},540`} />
            <polyline fill="none" stroke={YESIL} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" points={gor.map((p) => p.join(',')).join(' ')} />
            <circle cx={gor[gor.length - 1][0]} cy={gor[gor.length - 1][1]} r={18} fill={ALTIN} />
          </svg>
          <Hap y={900} p={pop(lt, 0.5) * (lt < d ? 1 : 0)} bg="#0f172a" px={44}>DÜNYANIN EN BÜYÜK KONAKLAMA PLATFORMLARINDAN BİRİ</Hap>
          <Damga y={930} p={pop(lt, d, true)} renk={ALTIN} px={76} don={-4}>VAZGEÇMEYEN KAZANIR</Damga>
        </>
      )
    },
  ],
}

// ─────────────────────────── 12 · Uzay ve Bilim (görseller: NASA, kamu malı) ───────────────────────────
const MOR = '#8b5cf6'
const Foto: React.FC<{ src: string; x: number; y: number; w: number; h: number; lt: number; p: number; odak?: string; yuvarlak?: number }> =
  ({ src, x, y, w, h, lt, p, odak = '50% 50%', yuvarlak = 32 }) => (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: yuvarlak, overflow: 'hidden', opacity: kl(p * 1.5),
      transform: `scale(${0.85 + 0.15 * Math.min(p, 1.05)})`, boxShadow: '0 30px 80px rgba(0,0,0,.6)', border: yuvarlak ? '3px solid rgba(255,255,255,.15)' : undefined }}>
      <Img src={staticFile(src)} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.04 + lt * 0.018})`, transformOrigin: odak }} />
    </div>
  )
// Voyager benzeri sonda (kodla çizim): çanak anten, gövde, altın plak, bomlar
const Sonda: React.FC = () => (
  <svg width={520} height={420} viewBox="0 0 520 420">
    <line x1={270} y1={250} x2={505} y2={70} stroke="#cbd5e1" strokeWidth={5} />
    <line x1={230} y1={270} x2={60} y2={380} stroke="#94a3b8" strokeWidth={9} />
    {[0, 1, 2].map((i) => <rect key={i} x={74 + i * 34} y={338 - i * 22} width={30} height={40} rx={6} fill="#64748b" stroke="#cbd5e1" strokeWidth={3}
      transform={`rotate(-33 ${89 + i * 34} ${358 - i * 22})`} />)}
    <polygon points="205,225 295,225 318,265 295,305 205,305 182,265" fill="#475569" stroke="#e2e8f0" strokeWidth={4} />
    <circle cx={250} cy={266} r={20} fill="#eab308" stroke="#fde68a" strokeWidth={3} />
    <ellipse cx={250} cy={180} rx={160} ry={50} fill="#f1f5f9" stroke="#cbd5e1" strokeWidth={4} />
    <ellipse cx={250} cy={170} rx={116} ry={32} fill="#e2e8f0" />
    <line x1={250} y1={170} x2={250} y2={104} stroke="#cbd5e1" strokeWidth={5} />
    <circle cx={250} cy={100} r={8} fill="#f1f5f9" />
  </svg>
)
const bez = (t: number, p0: number[], p1: number[], p2: number[]) =>
  [0, 1].map((k) => (1 - t) * (1 - t) * p0[k] + 2 * (1 - t) * t * p1[k] + t * t * p2[k])

const k12: KanalGorsel = {
  renk: MOR,
  ikon: { yok: ['uydu', 'altin'] },  // Voyager fotoğrafı sahnede; "altın kaplı plak" para değil
  arka: (c) => (
    <>
      <div style={{ position: 'absolute', inset: 0, background: '#02030a' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 25% 30%, rgba(139,92,246,.22), transparent 45%), radial-gradient(circle at 80% 70%, rgba(37,99,235,.2), transparent 45%)' }} />
      {Array.from({ length: 200 }, (_, i) => {
        const derin = 0.3 + random(`sd${i}`) * 0.7
        return <div key={i} style={{ position: 'absolute', left: random(`sx${i}`) * 1080, top: ((random(`sy${i}`) * 1920 + c.t * 10 * derin) % 1920),
          width: 1 + derin * 3, height: 1 + derin * 3, borderRadius: 9, background: '#fff',
          opacity: 0.35 + 0.65 * Math.abs(Math.sin(c.t * (0.5 + random(`st${i}`) * 2) + i)) }} />
      })}
    </>
  ),
  parcalar: [
    (lt) => (
      <>
        <Orta y={300} p={pop(lt, 0.05, true)}><div style={yz(200, '#fff', { textShadow: '0 0 50px rgba(139,92,246,.8)' })}>1977</div></Orta>
        <Foto src="gorsel/PIA21740.jpg" x={140} y={560} w={800} h={640} lt={lt} p={pop(lt, 0.3)} odak="50% 30%" />
      </>
    ),
    (lt) => {
      const d = yumusak(lin(lt, 0.2, 3.4))
      const yol = [
        { ad: 'VOYAGER 1', p0: [180, 820], p1: [420, 300], p2: [980, 160], r: '#a78bfa' },
        { ad: 'VOYAGER 2', p0: [180, 820], p1: [620, 760], p2: [960, 420], r: '#60a5fa' },
      ]
      return (
        <svg width={1080} height={1000} style={{ position: 'absolute', left: 0, top: 290, opacity: kl(pop(lt, 0) * 1.6) }}>
          <circle cx={180} cy={820} r={56} fill="#2563eb" /><circle cx={166} cy={806} r={18} fill="#22c55e" opacity={0.8} />
          {yol.map((y, i) => {
            const nokta = bez(d, y.p0, y.p1, y.p2)
            return (
              <g key={i}>
                <path d={`M ${y.p0.join(' ')} Q ${y.p1.join(' ')} ${y.p2.join(' ')}`} stroke={y.r} strokeWidth={4} strokeDasharray="14 14" fill="none" opacity={0.45} />
                <circle cx={nokta[0]} cy={nokta[1]} r={20} fill="#fff" />
                <circle cx={nokta[0]} cy={nokta[1]} r={36} fill="none" stroke={y.r} strokeWidth={4} opacity={0.7} />
                <text x={nokta[0] - 30} y={nokta[1] + (i ? 80 : -50)} textAnchor="end" fontSize={50} fontWeight={900} fill="#fff">{y.ad}</text>
              </g>
            )
          })}
        </svg>
      )
    },
    (lt, c, a) => (
      <>
        <Foto src="gorsel/PIA14113.jpg" x={70} y={330} w={940} h={529} lt={lt} p={pop(lt, 0)} />
        <Hap y={920} p={pop(lt, 0.4)} bg={ALTIN} renk="#1e1b4b" px={50}>ALTIN KAPLI PLAK</Hap>
        <Hap y={1040} p={pop(lt, a('uzaylılar', 1.6))} bg={MOR} px={44}>UZAYLILAR BULURSA DİYE</Hap>
      </>
    ),
    (lt, c, a) => (
      <>
        <Orta y={330} p={pop(lt, 0)}><div style={yz(300, '#fff', { textShadow: '0 0 60px rgba(139,92,246,.8)' })}>{say(lt, 0.1, 55, 1.2)}</div></Orta>
        <Orta y={660} p={pop(lt, 0.4)}><div style={yz(84, '#c4b5fd')}>DİLDE SELAM</div></Orta>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 830, display: 'flex', justifyContent: 'center', gap: 24 }}>
          {[['SESLER', a('sesler', 2.4)], ['MÜZİKLER', a('müzikler', 3)]].map(([m, d]) => {
            const p = pop(lt, d as number)
            return <div key={m as string} lang="tr" style={{ ...yz(46), background: 'rgba(139,92,246,.25)', border: `3px solid ${MOR}`, borderRadius: 999,
              padding: '16px 36px', opacity: kl(p * 1.6), transform: `scale(${0.5 + 0.5 * p})` }}>{m}</div>
          })}
        </div>
      </>
    ),
    (lt, c, a) => (
      <>
        <Orta y={330} p={pop(lt, 0.05, true)}><div style={yz(150, '#fff', { textShadow: '0 0 50px rgba(139,92,246,.9)' })}>TÜRKÇE!</div></Orta>
        <Orta y={560} p={pop(lt, a('sayın', 2))}>
          <div style={{ width: 940, borderRadius: 40, background: 'rgba(30,27,75,.85)', border: '3px solid rgba(167,139,250,.6)', padding: '44px 50px', boxSizing: 'border-box' }}>
            <div lang="tr" style={yz(60, '#fff', { fontWeight: 800, lineHeight: 1.22, letterSpacing: 0 })}>“Sayın Türkçe bilen arkadaşlarımız, sabah şerifleriniz hayrolsun.”</div>
            <div style={{ ...yz(32, '#a78bfa', { fontWeight: 800, letterSpacing: 0 }), marginTop: 26 }}>Voyager Altın Plak · 1977</div>
          </div>
        </Orta>
      </>
    ),
    (lt, c, a) => {
      const u = yumusak(lin(lt, 0, 5))
      return (
        <>
          {Array.from({ length: 46 }, (_, i) => {
            const aci = random(`wa${i}`) * Math.PI * 2
            const r0 = ((random(`wr${i}`) * 700 + lt * (160 + random(`wv${i}`) * 220)) % 760) + 40
            const boy = 20 + r0 * 0.12
            return <div key={i} style={{ position: 'absolute', left: 540 + Math.cos(aci) * r0, top: 760 + Math.sin(aci) * r0, width: boy, height: 3,
              background: 'rgba(255,255,255,.7)', transform: `rotate(${aci}rad)`, transformOrigin: '0 50%', opacity: kl(r0 / 300) }} />
          })}
          <div style={{ position: 'absolute', left: 280 + 70 * u, top: 560 - 80 * u, opacity: kl(pop(lt, 0) * 1.6),
            transform: `scale(${1.55 * (1 - 0.3 * u)}) rotate(${-8 + 6 * Math.sin(lt * 0.8)}deg)` }}><Sonda /></div>
          <Hap y={330} p={pop(lt, 0.4)} bg={MOR} px={52}>YILDIZLAR ARASI UZAY</Hap>
          <Hap y={1090} p={pop(lt, a('bilinmeyene', 2))} bg="rgba(30,27,75,.9)" px={46}>BİLİNMEYENE DOĞRU</Hap>
        </>
      )
    },
  ],
}

// ─────────────────────────── 19 · Anadolu Rivayetleri (halk anlatısı) ───────────────────────────
// ekip gösterdiği tarz (Paranormal Gerçekler · "Anadolu Rivayetleri", 310 bin izlenme): düz 2B çizim, karlı köy,
// kilim deseni, gaz lambası; koyu lacivert gece + sıcak lamba ışığı, kar, yavaş kamera kayması. Hikâye: Al Karısı rivayeti.
const GECE = '#0b1430', LAMBA = '#ffb347', KAN = '#8b1d1d'
const Tanim19: React.FC = () => (
  <defs>
    <linearGradient id="r9gok" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#050a1c" /><stop offset="0.7" stopColor="#14234d" /><stop offset="1" stopColor="#24355f" /></linearGradient>
    <linearGradient id="r9kar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9d3ea" /><stop offset="1" stopColor="#7f8db0" /></linearGradient>
    <linearGradient id="r9karGece" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8e9bc0" /><stop offset="0.5" stopColor="#56638c" /><stop offset="1" stopColor="#2c3760" /></linearGradient>
    <linearGradient id="r9duvar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6b4a32" /><stop offset="1" stopColor="#3e2a1c" /></linearGradient>
    <radialGradient id="r9isik" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="rgba(255,190,100,.85)" /><stop offset="0.5" stopColor="rgba(255,170,80,.25)" /><stop offset="1" stopColor="rgba(255,170,80,0)" /></radialGradient>
    <radialGradient id="r9ay" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="rgba(220,230,255,.6)" /><stop offset="1" stopColor="rgba(220,230,255,0)" /></radialGradient>
    <linearGradient id="r9su" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1d3266" /><stop offset="1" stopColor="#0a1533" /></linearGradient>
    <linearGradient id="r9igne" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8a94a6" /><stop offset="0.45" stopColor="#f8fafc" /><stop offset="1" stopColor="#64748b" /></linearGradient>
    <pattern id="r9kilim" width="120" height="120" patternUnits="userSpaceOnUse">
      <rect width="120" height="120" fill={KAN} />
      <path d="M 60 14 L 98 60 L 60 106 L 22 60 Z" fill="#c8941e" /><path d="M 60 34 L 80 60 L 60 86 L 40 60 Z" fill="#2a1410" />
      <path d="M 60 50 L 68 60 L 60 70 L 52 60 Z" fill="#e9c46a" />
      {[[8, 8], [112, 8], [8, 112], [112, 112]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} fill="#f1e3c2" />)}
      <rect x="0" y="0" width="4" height="120" fill="#5c1010" />
    </pattern>
    <pattern id="r9yazma" width="34" height="34" patternUnits="userSpaceOnUse">
      <rect width="34" height="34" fill="#9b1c1c" /><circle cx="9" cy="9" r="3.4" fill="#fde68a" /><circle cx="26" cy="25" r="3" fill="#f1f5f9" /><circle cx="26" cy="8" r="1.8" fill="#86efac" />
    </pattern>
    <filter id="r9bulanik" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="12" /></filter>
    <filter id="r9parilti" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="22" /></filter>
  </defs>
)
// Kamera yavaşça yaklaşır/kayar (referanstaki gibi): sahne başına küçük bir itme
const Kamera: React.FC<{ lt: number; x?: number; y?: number; z?: number; children: React.ReactNode }> = ({ lt, x = 0, y = 0, z = 0.018, children }) => (
  <div style={{ position: 'absolute', left: 0, top: 255, width: 1080, height: 1120, overflow: 'hidden' }}>
    <div style={{ width: 1080, height: 1120, transform: `scale(${1.03 + lt * z}) translate(${x * lt}px,${y * lt}px)`, transformOrigin: '50% 45%' }}>{children}</div>
  </div>
)
const Ev: React.FC<{ x: number; y: number; s?: number; isik?: number }> = ({ x, y, s = 1, isik = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-120} y={-110} width={240} height={150} fill="url(#r9duvar)" />
    {Array.from({ length: 5 }, (_, i) => <rect key={i} x={-120} y={-100 + i * 30} width={240} height={3} fill="rgba(0,0,0,.18)" />)}
    <path d="M -145 -105 L 0 -190 L 145 -105 Z" fill="#3a2a22" />
    <path d="M -150 -100 Q -70 -150 0 -195 Q 70 -150 150 -100 Q 60 -120 0 -118 Q -60 -120 -150 -100 Z" fill="#e8eef9" />
    <rect x={60} y={-200} width={26} height={60} fill="#4a3a30" /><rect x={56} y={-206} width={34} height={12} fill="#e8eef9" />
    <circle cx={-40} cy={-40} r={80 * isik} fill="url(#r9isik)" />
    <rect x={-70} y={-75} width={60} height={52} fill={isik > 0.05 ? `rgba(255,196,110,${0.35 + 0.65 * isik})` : '#1a2238'} stroke="#2a1d14" strokeWidth={6} />
    <rect x={-42} y={-75} width={4} height={52} fill="#2a1d14" /><rect x={-70} y={-51} width={60} height={4} fill="#2a1d14" />
    <rect x={30} y={-60} width={56} height={100} fill="#3b2516" stroke="#24160d" strokeWidth={5} />
    <path d="M -130 40 Q 0 20 130 40 L 130 60 L -130 60 Z" fill="#dfe6f4" />
  </g>
)
const Koy: React.FC<{ t: number; isikSon?: number }> = ({ t, isikSon = 1 }) => (
  <svg width={1080} height={1120} viewBox="0 0 1080 1120">
    <Tanim19 />
    <rect width={1080} height={1120} fill="url(#r9gok)" />
    <circle cx={820} cy={210} r={180} fill="url(#r9ay)" /><circle cx={820} cy={210} r={62} fill="#e7ecfb" /><circle cx={800} cy={196} r={10} fill="rgba(150,160,190,.4)" />
    {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={random(`ys${i}`) * 1080} cy={random(`yy${i}`) * 480} r={1 + random(`yr${i}`) * 2} fill="#fff" opacity={0.4 + 0.6 * Math.abs(Math.sin(t * 1.5 + i))} />)}
    <path d="M 0 620 L 160 430 L 300 560 L 470 380 L 640 560 L 800 420 L 1080 640 L 1080 1120 L 0 1120 Z" fill="#1b2a52" />
    <path d="M 160 430 L 205 482 L 182 470 L 160 490 L 140 470 L 118 482 Z M 470 380 L 520 440 L 495 428 L 470 450 L 448 430 L 420 440 Z M 800 420 L 850 470 L 825 462 L 800 480 L 778 462 L 752 470 Z" fill="#c9d3ea" />
    <path d="M 0 760 Q 540 690 1080 770 L 1080 1120 L 0 1120 Z" fill="url(#r9kar)" />
    <Ev x={250} y={800} s={0.9} isik={1} />
    <Ev x={590} y={760} s={0.7} isik={isikSon} />
    <Ev x={880} y={830} s={1} isik={1} />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M ${300 + i * 300} ${600 - i * 10} q ${-20 + Math.sin(t + i) * 10} -60 0 -120 q 20 -60 0 -120`} stroke="rgba(200,210,235,.18)" strokeWidth={22} fill="none" strokeLinecap="round" />
    ))}
    {Array.from({ length: 14 }, (_, i) => <rect key={i} x={40 + i * 74} y={930 + Math.sin(i) * 6} width={10} height={70} fill="#3a2a22" />)}
    <rect x={30} y={950} width={1040} height={8} fill="#3a2a22" /><rect x={30} y={980} width={1040} height={8} fill="#3a2a22" />
  </svg>
)
const Lohusa: React.FC<{ t: number; kurdele: number; igne: number }> = ({ t, kurdele, igne }) => {
  const alev = 1 + 0.08 * Math.sin(t * 13) * Math.sin(t * 7)
  return (
    <svg width={1080} height={1120} viewBox="0 0 1080 1120">
      <Tanim19 />
      <rect width={1080} height={1120} fill="url(#r9kilim)" />
      <rect width={1080} height={1120} fill="rgba(10,6,20,.55)" />
      <circle cx={230} cy={520} r={420 * alev} fill="url(#r9isik)" />
      {/* yatak + yorgan */}
      <rect x={140} y={700} width={860} height={300} rx={30} fill="#5a2a1a" />
      <path d="M 180 700 Q 560 610 980 700 L 980 900 Q 560 940 180 900 Z" fill="#b45309" />
      <path d="M 180 700 Q 560 610 980 700 L 980 740 Q 560 660 180 740 Z" fill="#f5e6c8" />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${240 + i * 130} 720 q 30 60 0 150`} stroke="rgba(120,53,15,.5)" strokeWidth={6} fill="none" />)}
      {/* lohusa: yazmalı kadın, yastıkta */}
      <ellipse cx={330} cy={690} rx={150} ry={60} fill="#f1f5f9" />
      <path d="M 250 640 Q 250 520 340 515 Q 430 520 430 640 Q 430 700 340 705 Q 250 700 250 640 Z" fill="url(#r9yazma)" />
      <ellipse cx={340} cy={625} rx={62} ry={72} fill="#e9b996" />
      <path d="M 312 618 Q 322 626 332 618 M 350 618 Q 360 626 370 618" stroke="#3b2a20" strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M 330 662 Q 341 668 352 662" stroke="#8a4a3a" strokeWidth={4} fill="none" strokeLinecap="round" />
      <circle cx={318} cy={644} r={9} fill="rgba(220,120,110,.35)" /><circle cx={364} cy={644} r={9} fill="rgba(220,120,110,.35)" />
      {/* beşik */}
      <path d="M 700 600 Q 790 680 880 600" stroke="#7c4a24" strokeWidth={16} fill="none" />
      <rect x={705} y={560} width={170} height={70} rx={30} fill="#8a5a2b" />
      <ellipse cx={790} cy={560} rx={70} ry={20} fill="#f5e6c8" /><circle cx={760} cy={552} r={20} fill="#e9b996" />
      {/* başucu: kırmızı kurdele */}
      <rect x={110} y={420} width={24} height={300} fill="#3e2716" />
      <g transform={`translate(122,440) scale(${kurdele})`}>
        <path d={`M 0 0 Q ${30 + Math.sin(t * 3) * 10} 60 ${10 + Math.sin(t * 3 + 1) * 14} 140`} stroke="#dc2626" strokeWidth={22} fill="none" strokeLinecap="round" />
        <path d={`M 0 0 Q ${-26 + Math.sin(t * 3 + 2) * 10} 70 ${-6 + Math.sin(t * 3 + 3) * 14} 150`} stroke="#b91c1c" strokeWidth={18} fill="none" strokeLinecap="round" />
        <circle r={22} fill="#ef4444" />
      </g>
      {/* yastık altında iğne */}
      <g opacity={igne} transform="translate(450,740) rotate(-8)">
        <rect x={0} y={-5} width={200} height={10} rx={5} fill="url(#r9igne)" />
        <ellipse cx={190} cy={0} rx={10} ry={5} fill="#1f2937" />
        <circle cx={0} cy={0} r={40} fill="rgba(226,232,240,.35)" filter="url(#r9parilti)" />
      </g>
      {/* gaz lambası */}
      <g transform="translate(940,520)">
        <ellipse cx={0} cy={110} rx={50} ry={14} fill="#a16207" />
        <path d="M -40 110 Q -50 60 0 50 Q 50 60 40 110 Z" fill="#ca8a04" />
        <path d="M -22 50 Q -36 -10 -14 -60 L 14 -60 Q 36 -10 22 50 Z" fill="rgba(255,255,255,.22)" stroke="rgba(255,255,255,.5)" strokeWidth={3} />
        <ellipse cx={0} cy={8} rx={10 * alev} ry={24 * alev} fill="#ffd27a" />
        <circle cx={0} cy={0} r={140} fill="url(#r9isik)" />
      </g>
    </svg>
  )
}
const AlKarisi: React.FC<{ x: number; y: number; s?: number; t: number; yakin?: boolean }> = ({ x, y, s = 1, t, yakin }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={330} rx={110} ry={18} fill="rgba(0,0,0,.35)" filter="url(#r9bulanik)" />
    <path d="M -70 -10 Q -95 160 -110 320 L 110 320 Q 95 160 70 -10 Z" fill="#d7dde8" />
    <path d="M -70 -10 Q -95 160 -110 320 L -60 320 Q -50 160 -30 -10 Z" fill="rgba(80,90,120,.35)" />
    {/* saç: yüzü örten uzun siyah saç */}
    <path d={`M -62 -120 Q 0 -175 62 -120 Q 92 20 ${86 + Math.sin(t * 1.6) * 8} 210 Q 20 190 0 230 Q -20 190 ${-86 + Math.sin(t * 1.6 + 1) * 8} 210 Q -92 20 -62 -120 Z`} fill="#0a0a12" />
    <path d="M -10 -60 Q -6 40 -12 150 M 14 -60 Q 20 40 16 160 M -36 -80 Q -46 40 -40 170" stroke="rgba(60,70,100,.5)" strokeWidth={4} fill="none" />
    {yakin && <><circle cx={-16} cy={-40} r={5} fill="#e5e7eb" opacity={0.6 + 0.4 * Math.sin(t * 4)} /><circle cx={18} cy={-40} r={5} fill="#e5e7eb" opacity={0.6 + 0.4 * Math.sin(t * 4)} /></>}
    {/* ters ayaklar: parmaklar arkaya */}
    <path d="M -50 318 L -50 336 L -88 336 Q -94 326 -80 318 Z" fill="#c9a88a" />
    <path d="M 50 318 L 50 336 L 12 336 Q 6 326 20 318 Z" fill="#c9a88a" />
  </g>
)
const Izler: React.FC<{ n: number; t: number }> = ({ n, t }) => (
  <svg width={1080} height={1120} viewBox="0 0 1080 1120">
    <Tanim19 />
    <rect width={1080} height={1120} fill="url(#r9gok)" />
    <path d="M 0 360 Q 540 300 1080 370 L 1080 1120 L 0 1120 Z" fill="url(#r9karGece)" />
    <circle cx={540} cy={330} r={260} fill="url(#r9isik)" opacity={0.55} />
    <Ev x={540} y={380} s={0.8} isik={1} />
    {Array.from({ length: 10 }, (_, i) => {
      const yk = 1080 - i * 66, xk = 540 + (i % 2 ? 46 : -46) + Math.sin(i * 0.7) * 20
      const sk = 1.25 - i * 0.07
      return i < n ? (
        <g key={i} transform={`translate(${xk},${yk}) scale(${sk})`} opacity={kl((n - i) * 1.5)}>
          {/* topuk eve, parmaklar dışarı: iz "evden uzaklaşıyor" gibi görünür */}
          <ellipse cx={0} cy={-10} rx={30} ry={46} fill="#232c4f" />
          {[-19, -7, 5, 17].map((dx, k) => <circle key={k} cx={dx} cy={46} r={8 - k * 0.8} fill="#232c4f" />)}
        </g>
      ) : null
    })}
    {Array.from({ length: 3 }, (_, i) => (
      <path key={i} d={`M ${200 + i * 300} 0 L ${180 + i * 300} 1120`} stroke="rgba(255,255,255,.03)" strokeWidth={120} />
    ))}
  </svg>
)
const Dere: React.FC<{ t: number }> = ({ t }) => (
  <svg width={1080} height={1120} viewBox="0 0 1080 1120">
    <Tanim19 />
    <rect width={1080} height={1120} fill="url(#r9gok)" />
    <circle cx={540} cy={240} r={220} fill="url(#r9ay)" /><circle cx={540} cy={240} r={70} fill="#e7ecfb" />
    <path d="M 0 520 Q 300 470 540 500 Q 800 530 1080 480 L 1080 1120 L 0 1120 Z" fill="url(#r9su)" />
    {Array.from({ length: 9 }, (_, i) => {
      const y = 560 + i * 55, w = 60 + i * 30
      return <rect key={i} x={540 - w / 2 + Math.sin(t * 1.4 + i) * 24} y={y} width={w} height={6} rx={3} fill="rgba(231,236,251,.55)" opacity={1 - i * 0.09} />
    })}
    {Array.from({ length: 4 }, (_, i) => {
      const u = (t * 0.4 + i / 4) % 1
      return <ellipse key={i} cx={360 + i * 120} cy={820} rx={40 + u * 220} ry={(40 + u * 220) * 0.22} fill="none" stroke="rgba(180,200,240,.5)" strokeWidth={4} opacity={1 - u} />
    })}
    <path d="M 0 900 Q 120 860 260 900 L 260 1120 L 0 1120 Z M 780 940 Q 920 880 1080 930 L 1080 1120 L 780 1120 Z" fill="#141b33" />
    <path d="M 0 900 Q 120 860 260 900 Q 120 880 0 915 Z M 780 940 Q 920 880 1080 930 Q 920 905 780 955 Z" fill="#c9d3ea" />
    {[[120, 700], [960, 760]].map(([x, y], i) => (
      <g key={i}>
        <path d={`M ${x} ${y + 200} L ${x} ${y - 120}`} stroke="#0f1428" strokeWidth={14} />
        {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M ${x} ${y - 100 + k * 40} L ${x + (k % 2 ? 70 : -70)} ${y - 140 + k * 40}`} stroke="#0f1428" strokeWidth={7} />)}
      </g>
    ))}
  </svg>
)
const Igne: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <svg width={1080} height={1120} viewBox="0 0 1080 1120">
    <Tanim19 />
    <rect width={1080} height={1120} fill="#06070d" />
    <circle cx={540} cy={560} r={360 * p} fill="rgba(226,232,240,.14)" filter="url(#r9parilti)" />
    <g transform={`translate(540,560) rotate(${-38 + Math.sin(t * 0.8) * 3}) scale(${0.6 + 0.4 * p})`}>
      <path d="M -420 0 L 380 -14 Q 420 -14 420 0 Q 420 14 380 14 Z" fill="url(#r9igne)" />
      <ellipse cx={360} cy={0} rx={34} ry={7} fill="#06070d" />
      <path d="M -300 -6 L 300 -10" stroke="rgba(255,255,255,.8)" strokeWidth={3} />
      <path transform={`translate(${-420 + ((t * 300) % 840)},0) scale(${0.6 + 0.4 * Math.sin(t * 6)})`} d="M 0 -30 L 7 -7 L 30 0 L 7 7 L 0 30 L -7 7 L -30 0 L -7 -7 Z" fill="#fff" />
    </g>
  </svg>
)
const Koylu: React.FC<{ t: number; bat: number }> = ({ t, bat }) => (
  <svg width={1080} height={1120} viewBox="0 0 1080 1120">
    <Tanim19 />
    <rect width={1080} height={1120} fill="#0c1228" />
    <circle cx={300} cy={400} r={380} fill="url(#r9isik)" opacity={0.6} />
    <AlKarisi x={720} y={430} s={1.5} t={t} />
    {/* köylü: kalpaklı, bıyıklı (referanstaki gibi) */}
    <g transform="translate(300,560)">
      <path d="M -150 560 Q -170 260 0 230 Q 170 260 150 560 Z" fill="#3b2f2a" />
      <path d="M -40 236 L 0 330 L 40 236 Z" fill="#e7e5e4" />
      <ellipse cx={0} cy={130} rx={92} ry={108} fill="#d6a17c" />
      <path d="M -96 80 Q -100 -40 0 -40 Q 100 -40 96 80 Q 60 40 0 46 Q -60 40 -96 80 Z" fill="#1c1917" />
      <path d="M -50 170 Q -25 150 0 168 Q 25 150 50 170 Q 30 190 0 178 Q -30 190 -50 170 Z" fill="#1c1917" />
      <circle cx={-34} cy={120} r={8} fill="#1c1917" /><circle cx={34} cy={120} r={8} fill="#1c1917" />
      <path d="M -54 96 L -16 104 M 54 96 L 16 104" stroke="#1c1917" strokeWidth={8} strokeLinecap="round" />
      {/* kol + iğne, Al Karısı'nın yakasına doğru */}
      <path d={`M 110 300 Q 240 ${260 - bat * 40} ${300 + bat * 80} ${200 - bat * 30}`} stroke="#3b2f2a" strokeWidth={56} fill="none" strokeLinecap="round" />
      <circle cx={300 + bat * 80} cy={200 - bat * 30} r={30} fill="#d6a17c" />
      <g transform={`translate(${320 + bat * 80},${190 - bat * 30}) rotate(-24)`}>
        <rect x={0} y={-4} width={120} height={8} rx={4} fill="url(#r9igne)" />
        <circle cx={130} cy={0} r={24 * bat} fill="rgba(255,255,255,.6)" filter="url(#r9parilti)" />
      </g>
    </g>
  </svg>
)
const Hizmetci: React.FC<{ t: number }> = ({ t }) => (
  <svg width={1080} height={1120} viewBox="0 0 1080 1120">
    <Tanim19 />
    <rect width={1080} height={1120} fill="url(#r9kilim)" />
    <rect width={1080} height={1120} fill="rgba(10,6,20,.6)" />
    <rect x={0} y={860} width={1080} height={260} fill="#2a1a12" />
    <circle cx={850} cy={420} r={380} fill="url(#r9isik)" opacity={0.7} />
    <g transform={`translate(${520 + Math.sin(t * 1.2) * 30},0)`}>
      <AlKarisi x={0} y={520} s={1.1} t={t} />
      <g transform={`translate(90,700) rotate(${20 + Math.sin(t * 3) * 14})`}>
        <rect x={-6} y={-200} width={12} height={260} fill="#8a5a2b" />
        <path d="M -40 60 L 40 60 L 60 170 L -60 170 Z" fill="#c8a25a" />
      </g>
    </g>
    {Array.from({ length: 12 }, (_, i) => {
      const u = (t * 0.5 + i / 12) % 1
      return <circle key={i} cx={560 + Math.sin(i * 2) * 140} cy={900 - u * 160} r={4} fill="rgba(240,220,190,.5)" opacity={1 - u} />
    })}
  </svg>
)
const Cocuk: React.FC<{ cek: number }> = ({ cek }) => (
  <svg width={1080} height={1120} viewBox="0 0 1080 1120">
    <Tanim19 />
    <rect width={1080} height={1120} fill="url(#r9kilim)" />
    <rect width={1080} height={1120} fill="rgba(0,0,0,.25)" />
    <path d="M 0 0 L 1080 0 L 1080 220 Q 540 300 0 220 Z" fill="#f1e3c2" opacity={0.9} />
    {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={30 + i * 50} cy={232 + Math.sin(i) * 14} r={9} fill={['#fde68a', '#86efac', '#f9a8d4'][i % 3]} />)}
    <g transform={`translate(${430 + cek * 260},${560 - cek * 120}) rotate(-20)`}>
      <rect x={-200} y={-7} width={400} height={14} rx={7} fill="url(#r9igne)" />
      <ellipse cx={180} cy={0} rx={18} ry={5} fill="#1f2937" />
    </g>
    {/* küçük el */}
    <g transform={`translate(${650 + cek * 260},${520 - cek * 120})`}>
      <ellipse cx={0} cy={0} rx={70} ry={52} fill="#e9b996" />
      {[-40, -14, 12, 36].map((dx, i) => <ellipse key={i} cx={dx} cy={-46} rx={14} ry={30} fill="#e9b996" />)}
      <ellipse cx={-70} cy={10} rx={30} ry={16} fill="#e9b996" transform="rotate(-30 -70 10)" />
      <rect x={-60} y={40} width={130} height={200} fill="#4a6fa5" />
    </g>
  </svg>
)
const Ciglik: React.FC<{ t: number; lt: number }> = ({ t, lt }) => (
  <div style={{ position: 'relative', width: 1080, height: 1120 }}>
    <Koy t={t} isikSon={1 - lin(lt, 0.5, 0.65)} />
    <svg width={1080} height={1120} viewBox="0 0 1080 1120" style={{ position: 'absolute', inset: 0 }}>
      {Array.from({ length: 4 }, (_, i) => {
        const u = lin(lt, 0.7 + i * 0.25, 2.2 + i * 0.25)
        return u > 0 && u < 1 ? <circle key={i} cx={590} cy={700} r={60 + u * 520} fill="none" stroke="rgba(255,255,255,.7)" strokeWidth={10 * (1 - u)} /> : null
      })}
      {Array.from({ length: 5 }, (_, i) => {
        const u = lin(lt, 0.9 + i * 0.1, 3.5)
        const x = 590 + (i - 2) * 80 + u * (i - 2) * 160, y = 640 - u * 520 - i * 20
        return u > 0 ? <path key={i} d={`M ${x - 30} ${y} Q ${x - 14} ${y - 18 * Math.sin(t * 14 + i)} ${x} ${y} Q ${x + 14} ${y - 18 * Math.sin(t * 14 + i)} ${x + 30} ${y}`}
          stroke="#05060c" strokeWidth={7} fill="none" /> : null
      })}
    </svg>
  </div>
)
const KAR = (t: number, n = 70) => Array.from({ length: n }, (_, i) => {
  const hiz = 40 + random(`kh${i}`) * 80, r = 3 + random(`kr${i}`) * 7
  const y = (((random(`ky${i}`) * 1900 + t * hiz) % 1900) + 1900) % 1900
  const x = random(`kx${i}`) * 1080 + Math.sin(t * 0.8 + i) * 24
  return <div key={i} style={{ position: 'absolute', left: x, top: y, width: r, height: r, borderRadius: 99, background: '#fff',
    opacity: 0.35 + random(`ko${i}`) * 0.5, filter: r > 7 ? 'blur(1.5px)' : undefined }} />
})

const k19: KanalGorsel = {
  renk: '#b91c1c',
  ikon: { yok: ['ev', 'su-damlasi'] },  // köy evi ve dere sahnede çizili
  arka: (c) => <div style={{ position: 'absolute', inset: 0, background: GECE }} />,
  ust: (c) => (
    <>
      {KAR(c.t)}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(110% 80% at 50% 45%,rgba(0,0,0,0) 50%,rgba(0,0,0,.6) 100%)' }} />
    </>
  ),
  parcalar: [
    (lt, c) => <Kamera lt={lt} y={-4}><Koy t={c.t} /></Kamera>,
    (lt, c, a) => <Kamera lt={lt} x={-3}><Lohusa t={c.t} kurdele={pop(lt, 0.1)} igne={pop(lt, a('iğne', 2.4))} /></Kamera>,
    (lt, c, a) => (
      <Kamera lt={lt} z={0.03}>
        <svg width={1080} height={1120} viewBox="0 0 1080 1120">
          <Tanim19 />
          <rect width={1080} height={1120} fill="url(#r9gok)" />
          <path d="M 0 800 Q 540 760 1080 810 L 1080 1120 L 0 1120 Z" fill="url(#r9kar)" />
          <rect x={300} y={120} width={480} height={640} fill="#1a1208" stroke="#3e2716" strokeWidth={30} />
          <circle cx={540} cy={440} r={300} fill="url(#r9ay)" opacity={0.5} />
          <AlKarisi x={540} y={360 + Math.sin(c.t) * 6} s={1.15} t={c.t} yakin={lt > a('ters', 3.4)} />
        </svg>
        <Hap y={860} p={pop(lt, a('ters', 3.4))} bg="#b91c1c" px={46}>AYAKLARI TERS</Hap>
      </Kamera>
    ),
    (lt, c) => <Kamera lt={lt} y={-6} z={0.012}><Izler n={Math.floor(lt * 3.2)} t={c.t} /></Kamera>,
    (lt, c) => <Kamera lt={lt} y={-5}><Dere t={c.t} /></Kamera>,
    (lt, c) => <Kamera lt={lt} z={0.03}><Igne t={c.t} p={pop(lt, 0.05, true)} /></Kamera>,
    (lt, c, a) => <Kamera lt={lt} x={-2}><Koylu t={c.t} bat={yumusak(lin(lt, a('iğne', 2.2) - 0.4, a('iğne', 2.2) + 0.4))} /></Kamera>,
    (lt, c) => <Kamera lt={lt} x={2}><Hizmetci t={c.t} /></Kamera>,
    (lt, c, a) => <Kamera lt={lt} z={0.03}><Cocuk cek={yumusak(lin(lt, a('çekip', 1.2) - 0.2, a('çekip', 1.2) + 0.8))} /></Kamera>,
    (lt, c) => <Kamera lt={lt} z={0.01}><Ciglik t={c.t} lt={lt} /></Kamera>,
    (lt, c, a) => (
      <>
        <Kamera lt={lt} z={0.01}><Koy t={c.t} isikSon={0} /></Kamera>
        <Hap y={620} p={pop(lt, 0.2)} bg="#b91c1c" px={48}>SİZİN KÖYÜNÜZDE DE ANLATILIR MIYDI?</Hap>
      </>
    ),
  ],
}

// ─────────────────────────── 20 · Bölüm Hikâyeleri ───────────────────────────
// 9 Ara 2026 (ekip, panel Fikirler #1): bölüm bölüm anlatılan duygusal/gizemli aile hikâyeleri (kurgu).
// Yalnız üretim hattı için: zemin = yağmurlu gece penceresi + masa lambası, üst = yağmur + vinyet. Sahneler veriden (hat.tsx).
const B20 = '#e11d48'
const k20: KanalGorsel = {
  renk: B20,
  arka: (c) => (
    <>
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#0b1226 0%,#111a36 45%,#070b18 100%)' }} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="b20cam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1e3a5f" /><stop offset="1" stopColor="#0f1c33" />
          </linearGradient>
          <radialGradient id="b20lamba" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#fde68a" stopOpacity="0.55" /><stop offset="1" stopColor="#fde68a" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* pencere: dört cam, ahşap çerçeve; içerik bandının arkasında soluk durur */}
        <g opacity={0.55}>
          <rect x={150} y={250} width={780} height={1000} rx={14} fill="url(#b20cam)" stroke="#2b1d14" strokeWidth={34} />
          <line x1={540} y1={250} x2={540} y2={1250} stroke="#2b1d14" strokeWidth={22} />
          <line x1={150} y1={750} x2={930} y2={750} stroke="#2b1d14" strokeWidth={22} />
          {Array.from({ length: 9 }, (_, i) => (
            <rect key={i} x={190 + i * 82} y={1050 - (i % 3) * 60} width={48} height={200 + (i % 3) * 60} fill="#0a1222" />
          ))}
          {[0, 2, 5, 7].map(i => (
            <rect key={i} x={202 + i * 82} y={1090 - (i % 3) * 60} width={14} height={18} fill="#fcd34d" opacity={0.5 + 0.3 * Math.sin(c.t * 0.7 + i)} />
          ))}
        </g>
        {/* masa ve lamba ışığı */}
        <rect x={0} y={1290} width={1080} height={630} fill="#140d0a" />
        <rect x={0} y={1290} width={1080} height={16} fill="#3b2a1e" />
        <circle cx={880} cy={1260} r={330} fill="url(#b20lamba)" opacity={0.85 + 0.1 * Math.sin(c.t * 2.1)} />
        <ellipse cx={880} cy={1290} rx={78} ry={16} fill="#292524" />
        <rect x={872} y={1112} width={16} height={178} rx={6} fill="#a8a29e" />
        <path d="M 795 1124 L 965 1124 L 925 1030 L 835 1030 Z" fill={B20} />
        <path d="M 835 1030 L 925 1030 L 932 1046 L 828 1046 Z" fill="#fb7185" opacity={0.6} />
      </svg>
    </>
  ),
  ust: (c) => (
    <>
      {Array.from({ length: 60 }, (_, i) => {
        const x = random(`b20x${i}`) * 1080, h = 50 + random(`b20h${i}`) * 70
        const y = ((random(`b20y${i}`) * 2000 + c.t * (900 + random(`b20v${i}`) * 500)) % 2100) - 120
        return <div key={i} style={{ position: 'absolute', left: x, top: y, width: 3, height: h, borderRadius: 3,
          background: 'linear-gradient(180deg,rgba(191,219,254,0),rgba(191,219,254,.35))', transform: 'rotate(8deg)' }} />
      })}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(110% 80% at 50% 45%,rgba(0,0,0,0) 50%,rgba(0,0,0,.6) 100%)' }} />
    </>
  ),
  parcalar: [],
}

export const GORSEL: Record<string, KanalGorsel> = {
  '20-bolum-hikayeleri': k20,
  '06-bunu-biliyor-muydun': k06,
  '07-tarihte-bugun': k07,
  '08-yapay-zeka-gundemi': k08,
  '09-gizem-ve-korku': k09,
  '10-itiraf-hikayeleri': k10,
  '19-anadolu-rivayetleri': k19,
  '11-para-ve-girisim': k11,
  '12-uzay-ve-bilim': k12,
}
