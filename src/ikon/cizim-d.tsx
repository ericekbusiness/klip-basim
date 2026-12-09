// Kelimede beliren ikonlar — D takımı (kılıç, kale, mum, kurukafa, hayalet, doğa, futbol). Kodla çizildi, telif yok, emoji yok.
// Stil: viewBox 0 0 240 240 · koyu kontur #172033 (5-6 px, yuvarlak birleşim) · iki tonlu doğrusal geçiş · bir beyaz parlama ·
// gradient/clip id'leri ikon adıyla öneklenir.
import React from 'react'

const K = '#172033'

const poly = (cx: number, cy: number, r: number, n: number, rot: number, ic = 1): string => {
  const out: string[] = []
  const m = n * (ic === 1 ? 1 : 2)
  for (let i = 0; i < m; i++) {
    const rr = ic !== 1 && i % 2 === 1 ? r * ic : r
    const a = ((rot + (360 / m) * i) * Math.PI) / 180
    out.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`)
  }
  return out.join(' ')
}
const pol = (cx: number, cy: number, r: number, deg: number): [number, number] => {
  const a = (deg * Math.PI) / 180
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)]
}

// Futbol topu (iki ikon paylaşır; id'ler çağıran ikonun önekiyle)
const Top: React.FC<{ cx: number; cy: number; R: number; p: string }> = ({ cx, cy, R, p }) => {
  const sw = R > 60 ? 6 : 5
  const merkez = poly(cx, cy, R * 0.28, 5, -90)
  const cizgiler: React.ReactNode[] = []
  const yamalar: React.ReactNode[] = []
  for (let k = 0; k < 5; k++) {
    const a = -90 + 72 * k
    const [x1, y1] = pol(cx, cy, R * 0.28, a)
    const [x2, y2] = pol(cx, cy, R * 0.52, a)
    cizgiler.push(<line key={'s' + k} x1={x1} y1={y1} x2={x2} y2={y2} stroke={K} strokeWidth={sw - 1} strokeLinecap="round" />)
    for (const d of [-36, 36]) {
      const [x3, y3] = pol(cx, cy, R * 0.73, a + d)
      cizgiler.push(<line key={'t' + k + d} x1={x2} y1={y2} x2={x3} y2={y3} stroke={K} strokeWidth={sw - 1} strokeLinecap="round" />)
    }
    const th = a + 36
    const [px, py] = pol(cx, cy, R * 1.04, th)
    yamalar.push(<polygon key={'y' + k} points={poly(px, py, R * 0.33, 5, th + 180)} fill={K} strokeLinejoin="round" />)
  }
  return (
    <g>
      <defs>
        <linearGradient id={p + '-b'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#b6c3d8" /></linearGradient>
        <clipPath id={p + '-c'}><circle cx={cx} cy={cy} r={R} /></clipPath>
      </defs>
      <circle cx={cx} cy={cy} r={R} fill={`url(#${p}-b)`} />
      <g clipPath={`url(#${p}-c)`}>
        {yamalar}
        {cizgiler}
        <polygon points={merkez} fill={K} stroke={K} strokeWidth="3" strokeLinejoin="round" />
      </g>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={K} strokeWidth={sw} />
      <path d={`M${cx - R * 0.62} ${cy - R * 0.3} Q${cx - R * 0.5} ${cy - R * 0.62} ${cx - R * 0.14} ${cy - R * 0.78}`} fill="none" stroke="#fff" strokeWidth={R > 60 ? 7 : 4} strokeLinecap="round" opacity=".6" />
    </g>
  )
}

const Kilic: React.FC = () => (
  <svg viewBox="0 0 240 240" width="100%" height="100%">
    <defs>
      <linearGradient id="kilic-b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f1f5f9" /><stop offset="1" stopColor="#8fa0b8" /></linearGradient>
      <linearGradient id="kilic-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fde047" /><stop offset="1" stopColor="#d99a06" /></linearGradient>
      <linearGradient id="kilic-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ef4444" /><stop offset="1" stopColor="#991b1b" /></linearGradient>
    </defs>
    <g transform="translate(120 120) rotate(45) scale(1.13) translate(-120 -116)">
      <path d="M120 8 L136 34 V150 H104 V34 Z" fill="url(#kilic-b)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
      <path d="M120 30 V146" stroke="#64748b" strokeWidth="4" strokeLinecap="round" opacity=".7" />
      <path d="M109 40 V142" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".5" />
      <rect x="112" y="162" width="16" height="36" rx="4" fill="url(#kilic-s)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
      <path d="M116 170 H124 M116 180 H124 M116 190 H124" stroke={K} strokeWidth="3" strokeLinecap="round" opacity=".6" />
      <path d="M58 156 Q58 148 70 148 H170 Q182 148 182 156 Q182 166 170 166 H70 Q58 166 58 156 Z" fill="url(#kilic-g)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
      <circle cx="120" cy="157" r="7" fill="#ef4444" stroke={K} strokeWidth="4" />
      <circle cx="120" cy="210" r="13" fill="url(#kilic-g)" stroke={K} strokeWidth="6" />
    </g>
  </svg>
)

const Kale: React.FC = () => (
  <svg viewBox="0 0 240 240" width="100%" height="100%">
    <defs>
      <linearGradient id="kale-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cbd5e1" /><stop offset="1" stopColor="#7185a3" /></linearGradient>
      <linearGradient id="kale-k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b8c4d8" /><stop offset="1" stopColor="#64779a" /></linearGradient>
      <linearGradient id="kale-d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#92400e" /><stop offset="1" stopColor="#5b2a0c" /></linearGradient>
    </defs>
    {[78, 110, 142].map((x) => <rect key={x} x={x} y="80" width="20" height="30" rx="2" fill="url(#kale-g)" stroke={K} strokeWidth="5" strokeLinejoin="round" />)}
    <rect x="78" y="100" width="84" height="108" fill="url(#kale-g)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    {[36, 54, 72].map((x) => <rect key={x} x={x} y="48" width="12" height="30" rx="2" fill="url(#kale-k)" stroke={K} strokeWidth="5" strokeLinejoin="round" />)}
    {[156, 174, 192].map((x) => <rect key={x} x={x} y="48" width="12" height="30" rx="2" fill="url(#kale-k)" stroke={K} strokeWidth="5" strokeLinejoin="round" />)}
    <rect x="36" y="68" width="48" height="140" fill="url(#kale-k)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <rect x="156" y="68" width="48" height="140" fill="url(#kale-k)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <path d="M102 208 V166 A18 18 0 0 1 138 166 V208 Z" fill="url(#kale-d)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <path d="M120 150 V208" stroke={K} strokeWidth="3" opacity=".5" />
    <rect x="54" y="96" width="12" height="28" rx="6" fill={K} />
    <rect x="174" y="96" width="12" height="28" rx="6" fill={K} />
    <rect x="114" y="122" width="12" height="22" rx="6" fill={K} />
    <path d="M44 84 V190" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".4" />
  </svg>
)

const Mum: React.FC = () => (
  <svg viewBox="0 0 240 240" width="100%" height="100%">
    <defs>
      <linearGradient id="mum-w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fffbeb" /><stop offset="1" stopColor="#fcd34d" /></linearGradient>
      <linearGradient id="mum-f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fde047" /><stop offset="1" stopColor="#ef4444" /></linearGradient>
      <linearGradient id="mum-p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#60a5fa" /><stop offset="1" stopColor="#2563eb" /></linearGradient>
    </defs>
    <g transform="translate(120 121) scale(1.07) translate(-120 -121)">
    <ellipse cx="120" cy="206" rx="64" ry="14" fill="url(#mum-p)" stroke={K} strokeWidth="6" />
    <path d="M88 112 Q88 100 100 100 H140 Q152 100 152 112 V196 Q152 208 140 208 H100 Q88 208 88 196 Z" fill="url(#mum-w)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <rect x="92" y="104" width="20" height="46" rx="10" fill="#fffdf2" stroke={K} strokeWidth="5" />
    <rect x="130" y="104" width="20" height="30" rx="10" fill="#fffdf2" stroke={K} strokeWidth="5" />
    <path d="M120 100 V84" stroke={K} strokeWidth="6" strokeLinecap="round" />
    <path d="M120 22 Q152 56 146 76 Q141 92 120 92 Q99 92 94 76 Q88 56 120 22 Z" fill="url(#mum-f)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <path d="M120 56 Q134 72 130 80 Q126 88 120 88 Q114 88 110 80 Q106 72 120 56 Z" fill="#fffbe0" />
    <path d="M100 118 V190" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".5" />
    <path d="M106 52 Q100 66 104 78" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".5" />
    </g>
  </svg>
)

const Kurukafa: React.FC = () => (
  <svg viewBox="0 0 240 240" width="100%" height="100%">
    <defs>
      <linearGradient id="kurukafa-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#b9c3d9" /></linearGradient>
    </defs>
    <path d="M120 20 C66 20 40 60 48 106 C52 128 68 138 76 148 V182 Q76 196 90 196 H150 Q164 196 164 182 V148 C172 138 188 128 192 106 C200 60 174 20 120 20 Z" fill="url(#kurukafa-g)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <ellipse cx="90" cy="108" rx="22" ry="26" fill={K} />
    <ellipse cx="150" cy="108" rx="22" ry="26" fill={K} />
    <circle cx="90" cy="112" r="7" fill="#a3e635" />
    <circle cx="150" cy="112" r="7" fill="#a3e635" />
    <path d="M120 134 L108 156 Q120 162 132 156 Z" fill={K} strokeLinejoin="round" stroke={K} strokeWidth="3" />
    <path d="M96 172 V196 M120 172 V196 M144 172 V196" stroke={K} strokeWidth="5" strokeLinecap="round" />
    <path d="M96 174 Q120 182 144 174" fill="none" stroke={K} strokeWidth="5" strokeLinecap="round" />
    <path d="M62 62 Q76 38 104 32" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity=".6" />
  </svg>
)

const Hayalet: React.FC = () => (
  <svg viewBox="0 0 240 240" width="100%" height="100%">
    <defs>
      <linearGradient id="hayalet-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#bdc6f5" /></linearGradient>
    </defs>
    <ellipse cx="44" cy="134" rx="22" ry="12" transform="rotate(-28 44 134)" fill="url(#hayalet-g)" stroke={K} strokeWidth="6" />
    <ellipse cx="196" cy="134" rx="22" ry="12" transform="rotate(28 196 134)" fill="url(#hayalet-g)" stroke={K} strokeWidth="6" />
    <path d="M120 18 C74 18 56 58 56 104 V196 Q56 214 70 206 Q80 200 88 208 Q98 220 108 208 Q120 196 132 208 Q142 220 152 208 Q160 200 170 206 Q184 214 184 196 V104 C184 58 166 18 120 18 Z" fill="url(#hayalet-g)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <ellipse cx="98" cy="96" rx="10" ry="15" fill={K} />
    <ellipse cx="142" cy="96" rx="10" ry="15" fill={K} />
    <ellipse cx="120" cy="136" rx="11" ry="15" fill={K} />
    <circle cx="82" cy="122" r="8" fill="#fda4af" opacity=".8" />
    <circle cx="158" cy="122" r="8" fill="#fda4af" opacity=".8" />
    <path d="M74 52 Q82 36 100 30" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity=".7" />
  </svg>
)

const KarTanesi: React.FC = () => {
  const kol = (
    <g>
      <path d="M120 40 V200" />
      <path d="M120 66 L98 46 M120 66 L142 46" />
      <path d="M120 174 L98 194 M120 174 L142 194" />
      <path d="M120 100 L106 88 M120 100 L134 88" />
      <path d="M120 140 L106 152 M120 140 L134 152" />
    </g>
  )
  return (
    <svg viewBox="0 0 240 240" width="100%" height="100%">
      <defs>
        <linearGradient id="kar-tanesi-d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7dd3fc" /><stop offset="1" stopColor="#2563eb" /></linearGradient>
        <linearGradient id="kar-tanesi-m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#bae6fd" /></linearGradient>
      </defs>
      <circle cx="120" cy="120" r="100" fill="url(#kar-tanesi-d)" stroke={K} strokeWidth="6" />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {[0, 60, 120].map((r) => <g key={'k' + r} transform={`rotate(${r} 120 120)`} stroke={K} strokeWidth="17">{kol}</g>)}
        {[0, 60, 120].map((r) => <g key={'b' + r} transform={`rotate(${r} 120 120)`} stroke="#ffffff" strokeWidth="7">{kol}</g>)}
      </g>
      <polygon points={poly(120, 120, 26, 6, 0)} fill="url(#kar-tanesi-m)" stroke={K} strokeWidth="5" strokeLinejoin="round" />
      <path d="M52 86 Q64 54 98 40" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity=".45" />
    </svg>
  )
}

const Simsek: React.FC = () => (
  <svg viewBox="0 0 240 240" width="100%" height="100%">
    <defs>
      <linearGradient id="simsek-c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#94a3b8" /><stop offset="1" stopColor="#475569" /></linearGradient>
      <linearGradient id="simsek-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fef08a" /><stop offset="1" stopColor="#f5a60b" /></linearGradient>
    </defs>
    <g transform="translate(0 -6)">
      <path d="M68 144 C36 144 28 106 58 98 C58 60 106 44 128 72 C150 52 196 66 192 104 C222 106 218 144 186 144 Z" fill="url(#simsek-c)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
      <path d="M52 108 Q54 86 80 76" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity=".4" />
    </g>
    <path d="M138 112 L90 176 H120 L100 228 L160 154 H130 L156 112 Z" fill="url(#simsek-b)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <path d="M132 124 L110 160" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".6" />
  </svg>
)

const Agac: React.FC = () => {
  const daireler: [number, number, number][] = [[120, 82, 50], [76, 110, 38], [164, 110, 38], [98, 58, 34], [142, 58, 34], [120, 120, 42]]
  return (
    <svg viewBox="0 0 240 240" width="100%" height="100%">
      <defs>
        <linearGradient id="agac-y" gradientUnits="userSpaceOnUse" x1="0" y1="24" x2="0" y2="168"><stop offset="0" stopColor="#4ade80" /><stop offset="1" stopColor="#15803d" /></linearGradient>
        <linearGradient id="agac-t" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#b4783c" /><stop offset="1" stopColor="#6e3f1b" /></linearGradient>
      </defs>
      <path d="M104 222 Q112 196 110 150 H134 Q132 196 140 222 Z" fill="url(#agac-t)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
      {daireler.map(([x, y, r], i) => <circle key={'o' + i} cx={x} cy={y} r={r} fill="#15803d" stroke={K} strokeWidth="6" />)}
      {daireler.map(([x, y, r], i) => <circle key={'i' + i} cx={x} cy={y} r={r - 3} fill="url(#agac-y)" />)}
      <circle cx="96" cy="130" r="7" fill="#bbf7d0" opacity=".7" />
      <circle cx="146" cy="96" r="7" fill="#166534" opacity=".5" />
      <circle cx="160" cy="130" r="6" fill="#166534" opacity=".5" />
      <path d="M72 92 Q80 62 108 48" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity=".45" />
    </svg>
  )
}

const Dag: React.FC = () => (
  <svg viewBox="0 0 240 240" width="100%" height="100%">
    <defs>
      <linearGradient id="dag-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8ea4e6" /><stop offset="1" stopColor="#5b6bb0" /></linearGradient>
      <linearGradient id="dag-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5b8bea" /><stop offset="1" stopColor="#2f4aa0" /></linearGradient>
      <linearGradient id="dag-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#cfe3fb" /></linearGradient>
    </defs>
    <path d="M118 210 L178 98 L226 210 Z" fill="url(#dag-a)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <path d="M178 98 L196 138 L186 130 L178 146 L168 130 L157 138 Z" fill="url(#dag-s)" stroke={K} strokeWidth="5" strokeLinejoin="round" />
    <path d="M14 210 L100 36 L186 210 Z" fill="url(#dag-b)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <path d="M100 36 L134 108 L116 98 L100 122 L84 98 L66 108 Z" fill="url(#dag-s)" stroke={K} strokeWidth="5" strokeLinejoin="round" />
    <path d="M60 150 L88 164" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".4" />
    <path d="M50 178 L68 172" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".4" />
  </svg>
)

const SuDamlasi: React.FC = () => (
  <svg viewBox="0 0 240 240" width="100%" height="100%">
    <defs>
      <linearGradient id="su-damlasi-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7dd3fc" /><stop offset="1" stopColor="#2563eb" /></linearGradient>
      <linearGradient id="su-damlasi-r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e0f2fe" /><stop offset="1" stopColor="#7dd3fc" /></linearGradient>
    </defs>
    <ellipse cx="120" cy="204" rx="100" ry="18" fill="url(#su-damlasi-r)" stroke={K} strokeWidth="5" />
    <ellipse cx="120" cy="204" rx="66" ry="10" fill="none" stroke="#38bdf8" strokeWidth="4" />
    <path d="M120 16 C120 16 60 88 60 140 A60 60 0 0 0 180 140 C180 88 120 16 120 16 Z" fill="url(#su-damlasi-g)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <path d="M86 128 Q84 156 104 172" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity=".5" />
    <circle cx="88" cy="108" r="6" fill="#fff" opacity=".5" />
  </svg>
)

const FutbolTopu: React.FC = () => (
  <svg viewBox="0 0 240 240" width="100%" height="100%">
    <Top cx={120} cy={120} R={96} p="futbol-topu" />
  </svg>
)

const Duduk: React.FC = () => (
  <svg viewBox="0 0 240 240" width="100%" height="100%">
    <defs>
      <linearGradient id="duduk-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#67e8f9" /><stop offset="1" stopColor="#0f6bd6" /></linearGradient>
      <linearGradient id="duduk-m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#38bdf8" /><stop offset="1" stopColor="#1e4fbf" /></linearGradient>
    </defs>
    <g transform="translate(-9 12)">
      <circle cx="170" cy="50" r="19" fill="none" stroke={K} strokeWidth="17" />
      <circle cx="170" cy="50" r="19" fill="none" stroke="#e2e8f0" strokeWidth="6" />
      <rect x="18" y="100" width="108" height="56" rx="16" fill="url(#duduk-m)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
      <rect x="56" y="108" width="34" height="13" rx="5" fill={K} />
      <circle cx="148" cy="130" r="66" fill="url(#duduk-g)" stroke={K} strokeWidth="6" />
      <circle cx="148" cy="130" r="36" fill="#0b3a8f" opacity=".25" />
      <circle cx="148" cy="130" r="22" fill="#ffffff" stroke={K} strokeWidth="5" />
      <path d="M110 92 Q122 76 146 70" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" opacity=".5" />
    </g>
  </svg>
)

const Stadyum: React.FC = () => (
  <svg viewBox="0 0 240 240" width="100%" height="100%">
    <defs>
      <linearGradient id="stadyum-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7388b8" /><stop offset="1" stopColor="#3d4f82" /></linearGradient>
      <linearGradient id="stadyum-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e2e8f0" /><stop offset="1" stopColor="#94a3c4" /></linearGradient>
      <linearGradient id="stadyum-p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4ade80" /><stop offset="1" stopColor="#15803d" /></linearGradient>
      <linearGradient id="stadyum-l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fffbe0" /><stop offset="1" stopColor="#fde047" /></linearGradient>
    </defs>
    {[36, 204].map((x) => (
      <g key={x}>
        <path d={`M${x} 110 V56`} stroke={K} strokeWidth="9" strokeLinecap="round" />
        <rect x={x - 22} y="22" width="44" height="34" rx="6" fill="url(#stadyum-l)" stroke={K} strokeWidth="5" strokeLinejoin="round" />
        <path d={`M${x - 22} 33 H${x + 22} M${x - 22} 45 H${x + 22} M${x} 22 V56`} stroke={K} strokeWidth="3" opacity=".7" />
      </g>
    ))}
    <path d="M18 134 V164 A102 52 0 0 0 222 164 V134 Z" fill="url(#stadyum-w)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <ellipse cx="120" cy="134" rx="102" ry="56" fill="url(#stadyum-s)" stroke={K} strokeWidth="6" />
    <ellipse cx="120" cy="134" rx="76" ry="38" fill="url(#stadyum-p)" stroke={K} strokeWidth="5" />
    <path d="M120 97 V171" stroke="#fff" strokeWidth="3.5" opacity=".85" />
    <ellipse cx="120" cy="134" rx="16" ry="9" fill="none" stroke="#fff" strokeWidth="3.5" opacity=".85" />
    <rect x="52" y="122" width="14" height="24" rx="2" fill="none" stroke="#fff" strokeWidth="3" opacity=".8" />
    <rect x="174" y="122" width="14" height="24" rx="2" fill="none" stroke="#fff" strokeWidth="3" opacity=".8" />
    <path d="M34 150 Q40 186 86 202" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".3" />
  </svg>
)

const KirmiziKart: React.FC = () => (
  <svg viewBox="0 0 240 240" width="100%" height="100%">
    <defs>
      <linearGradient id="kirmizi-kart-k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f87171" /><stop offset="1" stopColor="#c81e1e" /></linearGradient>
      <linearGradient id="kirmizi-kart-e" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fde2c8" /><stop offset="1" stopColor="#f0a77c" /></linearGradient>
      <linearGradient id="kirmizi-kart-m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#334155" /><stop offset="1" stopColor="#172033" /></linearGradient>
    </defs>
    <g transform="rotate(-8 120 80)">
      <rect x="80" y="14" width="80" height="128" rx="9" fill="url(#kirmizi-kart-k)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
      <path d="M92 28 V110" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity=".45" />
    </g>
    <rect x="86" y="198" width="76" height="26" rx="6" fill="url(#kirmizi-kart-m)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    {[118, 138, 158, 178].map((y) => <rect key={y} x="66" y={y} width="108" height="26" rx="13" fill="url(#kirmizi-kart-e)" stroke={K} strokeWidth="5.5" strokeLinejoin="round" />)}
    <rect x="46" y="112" width="44" height="26" rx="13" transform="rotate(-62 68 125)" fill="url(#kirmizi-kart-e)" stroke={K} strokeWidth="5.5" strokeLinejoin="round" />
    <path d="M84 126 H140" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".45" />
  </svg>
)

const GolAgi: React.FC = () => {
  const cizgi: React.ReactNode[] = []
  for (let x = 56; x < 204; x += 20) cizgi.push(<line key={'v' + x} x1={x} y1="56" x2={x} y2="200" />)
  for (let y = 76; y < 200; y += 20) cizgi.push(<line key={'h' + y} x1="36" y1={y} x2="204" y2={y} />)
  return (
    <svg viewBox="0 0 240 240" width="100%" height="100%">
      <defs>
        <linearGradient id="gol-agi-n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e0f2fe" /><stop offset="1" stopColor="#bcd8f5" /></linearGradient>
        <linearGradient id="gol-agi-z" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4ade80" /><stop offset="1" stopColor="#15803d" /></linearGradient>
      </defs>
      <rect x="16" y="196" width="208" height="24" rx="8" fill="url(#gol-agi-z)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
      <rect x="36" y="56" width="168" height="144" fill="url(#gol-agi-n)" />
      <g stroke="#7f95b5" strokeWidth="3">{cizgi}</g>
      <path d="M36 200 V56 H204 V200" fill="none" stroke={K} strokeWidth="18" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M36 200 V56 H204 V200" fill="none" stroke="#ffffff" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M66 82 L88 102 M58 112 L80 124 M92 70 L106 90" stroke="#2563eb" strokeWidth="6" strokeLinecap="round" />
      <Top cx={132} cy={136} R={38} p="gol-agi" />
    </svg>
  )
}

const Madalya: React.FC = () => (
  <svg viewBox="0 0 240 240" width="100%" height="100%">
    <defs>
      <linearGradient id="madalya-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#60a5fa" /><stop offset="1" stopColor="#1d4ed8" /></linearGradient>
      <linearGradient id="madalya-r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f87171" /><stop offset="1" stopColor="#c81e1e" /></linearGradient>
      <linearGradient id="madalya-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fde047" /><stop offset="1" stopColor="#d99a06" /></linearGradient>
      <linearGradient id="madalya-i" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fef08a" /><stop offset="1" stopColor="#f2b705" /></linearGradient>
    </defs>
    <polygon points="56,14 100,14 148,120 104,120" fill="url(#madalya-a)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <polygon points="184,14 140,14 92,120 136,120" fill="url(#madalya-r)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <circle cx="120" cy="160" r="60" fill="url(#madalya-g)" stroke={K} strokeWidth="6" />
    <circle cx="120" cy="160" r="43" fill="url(#madalya-i)" stroke={K} strokeWidth="5" />
    <polygon points={poly(120, 160, 30, 5, -90, 0.46)} fill="#ffffff" stroke={K} strokeWidth="5" strokeLinejoin="round" />
    <path d="M78 134 Q88 108 114 102" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity=".5" />
  </svg>
)

export const IKON_D: Record<string, React.FC> = {
  'kilic': Kilic,
  'kale': Kale,
  'mum': Mum,
  'kurukafa': Kurukafa,
  'hayalet': Hayalet,
  'kar-tanesi': KarTanesi,
  'simsek': Simsek,
  'agac': Agac,
  'dag': Dag,
  'su-damlasi': SuDamlasi,
  'futbol-topu': FutbolTopu,
  'duduk': Duduk,
  'stadyum': Stadyum,
  'kirmizi-kart': KirmiziKart,
  'gol-agi': GolAgi,
  'madalya': Madalya,
}
