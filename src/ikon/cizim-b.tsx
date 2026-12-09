// Kelimede beliren ikonlar — B takımı (para, duygu, nesne, yiyecek). Kodla çizildi, telif yok, emoji yok.
// Stil: viewBox 0 0 240 240 · kalın koyu kontur #172033 · iki tonlu geçiş · bir beyaz parlama · id'ler ikon adıyla öneklenir.
import React from 'react'

const K = '#172033'

const Grad: React.FC<{ id: string; a: string; b: string; x2?: number; y2?: number }> = ({ id, a, b, x2 = 0, y2 = 1 }) => (
  <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>
    <stop offset="0" stopColor={a} />
    <stop offset="1" stopColor={b} />
  </linearGradient>
)

const Para: React.FC = () => (
  <svg viewBox="0 0 240 240" width="100%" height="100%">
    <defs>
      <Grad id="para-g" a="#86efac" b="#16a34a" />
      <Grad id="para-h" a="#4ade80" b="#15803d" />
    </defs>
    <g transform="rotate(-8 120 120)">
      <rect x="30" y="52" width="170" height="92" rx="12" fill="url(#para-h)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    </g>
    <g transform="rotate(4 120 120)">
      <rect x="34" y="80" width="176" height="96" rx="12" fill="url(#para-h)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    </g>
    <rect x="30" y="100" width="180" height="100" rx="12" fill="url(#para-g)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <rect x="42" y="112" width="156" height="76" rx="6" fill="none" stroke="#166534" strokeWidth="3" />
    <circle cx="120" cy="150" r="24" fill="#bbf7d0" stroke="#166534" strokeWidth="4" />
    <circle cx="120" cy="150" r="10" fill="#22c55e" />
    <circle cx="56" cy="126" r="7" fill="#166534" />
    <circle cx="184" cy="174" r="7" fill="#166534" />
    <path d="M40 110 L110 110 L50 140 Z" fill="#fff" opacity=".35" />
  </svg>
)

const Coin: React.FC<{ y: number; id: string }> = ({ y, id }) => (
  <g>
    <path d={`M48 ${y} L48 ${y + 26} A72 22 0 0 0 192 ${y + 26} L192 ${y} Z`} fill={`url(#${id}-s)`} stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <ellipse cx="120" cy={y} rx="72" ry="22" fill={`url(#${id}-g)`} stroke={K} strokeWidth="6" />
    <ellipse cx="120" cy={y} rx="50" ry="13" fill="none" stroke="#b45309" strokeWidth="3" opacity=".7" />
  </g>
)

const Altin: React.FC = () => (
  <svg viewBox="0 0 240 240" width="100%" height="100%">
    <defs>
      <Grad id="altin-g" a="#fef08a" b="#f59e0b" />
      <Grad id="altin-s" a="#fbbf24" b="#b45309" />
    </defs>
    <Coin y={156} id="altin" />
    <Coin y={118} id="altin" />
    <Coin y={80} id="altin" />
    <path d="M80 70 Q110 62 140 66" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".5" />
    <path d="M168 40 L172 52 L184 56 L172 60 L168 72 L164 60 L152 56 L164 52 Z" fill="#fff" stroke={K} strokeWidth="3" strokeLinejoin="round" />
  </svg>
)

const Cuzdan: React.FC = () => (
  <svg viewBox="0 0 240 240" width="100%" height="100%">
    <defs>
      <Grad id="cuzdan-g" a="#b9784a" b="#6b3a1f" />
      <Grad id="cuzdan-n" a="#86efac" b="#16a34a" />
      <Grad id="cuzdan-k" a="#fde68a" b="#d97706" />
    </defs>
    <g transform="rotate(-6 120 80)">
      <rect x="62" y="30" width="110" height="80" rx="8" fill="url(#cuzdan-n)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
      <circle cx="117" cy="68" r="17" fill="#bbf7d0" stroke="#166534" strokeWidth="4" />
    </g>
    <rect x="22" y="76" width="196" height="136" rx="22" fill="url(#cuzdan-g)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <path d="M40 98 L200 98" stroke="#fcd9b6" strokeWidth="3" strokeDasharray="8 7" strokeLinecap="round" opacity=".7" />
    <rect x="144" y="124" width="82" height="52" rx="16" fill="url(#cuzdan-g)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <circle cx="170" cy="150" r="9" fill="url(#cuzdan-k)" stroke={K} strokeWidth="4" />
    <path d="M36 92 Q36 84 46 84 L110 84" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".4" />
  </svg>
)

const KrediKarti: React.FC = () => (
  <svg viewBox="0 0 240 240" width="100%" height="100%">
    <defs>
      <Grad id="kredi-karti-g" a="#60a5fa" b="#4338ca" x2={1} y2={1} />
      <Grad id="kredi-karti-c" a="#fef08a" b="#f59e0b" />
    </defs>
    <g transform="rotate(-10 120 120)">
      <rect x="22" y="48" width="196" height="132" rx="18" fill="url(#kredi-karti-g)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
      <rect x="22" y="70" width="196" height="26" fill="#0f172a" opacity=".55" />
      <rect x="44" y="110" width="46" height="36" rx="7" fill="url(#kredi-karti-c)" stroke={K} strokeWidth="4" />
      <path d="M44 128 L90 128 M67 110 L67 146" stroke="#b45309" strokeWidth="3" />
      <rect x="44" y="156" width="70" height="9" rx="4.5" fill="#fff" opacity=".85" />
      {/* temassız ödeme dalgaları (marka logosu YOK — iki üst üste daire Mastercard'a benziyordu) */}
      <path d="M170 136 Q178 148 170 160 M181 130 Q193 148 181 166 M192 124 Q208 148 192 172" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".9" />
      <path d="M30 60 Q30 54 38 54 L120 54 L70 100 L30 100 Z" fill="#fff" opacity=".2" />
    </g>
  </svg>
)

const GrafikYukari: React.FC = () => (
  <svg viewBox="0 0 240 240" width="100%" height="100%">
    <defs>
      <Grad id="grafik-yukari-b" a="#93c5fd" b="#2563eb" />
      <Grad id="grafik-yukari-a" a="#86efac" b="#15803d" />
    </defs>
    <rect x="34" y="144" width="40" height="72" rx="6" fill="url(#grafik-yukari-b)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <rect x="100" y="112" width="40" height="104" rx="6" fill="url(#grafik-yukari-b)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <rect x="166" y="78" width="40" height="138" rx="6" fill="url(#grafik-yukari-b)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <path d="M42 152 L42 200 M108 120 L108 200 M174 86 L174 200" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".4" />
    <path d="M40 112 L96 72 L124 92 L180 36" fill="none" stroke={K} strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M40 112 L96 72 L124 92 L172 44" fill="none" stroke="url(#grafik-yukari-a)" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M144 28 L212 24 L208 92 Z" fill="url(#grafik-yukari-a)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
  </svg>
)

const GrafikAsagi: React.FC = () => (
  <svg viewBox="0 0 240 240" width="100%" height="100%">
    <defs>
      <Grad id="grafik-asagi-a" a="#fca5a5" b="#dc2626" />
      <Grad id="grafik-asagi-b" a="#ffffff" b="#e2e8f0" />
    </defs>
    <rect x="22" y="28" width="196" height="184" rx="16" fill="url(#grafik-asagi-b)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <path d="M44 84 L196 84 M44 124 L196 124 M44 164 L196 164" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
    <path d="M44 52 L44 190 L198 190" fill="none" stroke={K} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M56 60 L96 98 L124 78 L170 142" fill="none" stroke={K} strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M56 60 L96 98 L124 78 L164 134" fill="none" stroke="url(#grafik-asagi-a)" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M142 168 L196 172 L190 112 Z" fill="url(#grafik-asagi-a)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <path d="M30 40 Q30 36 36 36 L90 36" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
  </svg>
)

const Hediye: React.FC = () => (
  <svg viewBox="0 0 240 240" width="100%" height="100%">
    <defs>
      <Grad id="hediye-g" a="#a78bfa" b="#6d28d9" />
      <Grad id="hediye-r" a="#fda4af" b="#e11d48" />
    </defs>
    <rect x="38" y="112" width="164" height="104" rx="10" fill="url(#hediye-g)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <rect x="28" y="82" width="184" height="42" rx="10" fill="url(#hediye-g)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <rect x="104" y="82" width="32" height="134" fill="url(#hediye-r)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <path d="M120 82 C80 74 54 54 70 36 C90 22 116 54 120 82 Z" fill="url(#hediye-r)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <path d="M120 82 C160 74 186 54 170 36 C150 22 124 54 120 82 Z" fill="url(#hediye-r)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <circle cx="120" cy="82" r="11" fill="url(#hediye-r)" stroke={K} strokeWidth="5" />
    <path d="M46 130 L46 200" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".4" />
  </svg>
)

const Kupa: React.FC = () => (
  <svg viewBox="0 0 240 240" width="100%" height="100%">
    <defs>
      <Grad id="kupa-g" a="#fef08a" b="#d97706" x2={1} y2={0} />
      <Grad id="kupa-b" a="#92400e" b="#451a03" />
    </defs>
    <path d="M64 56 C20 52 22 112 80 122" fill="none" stroke={K} strokeWidth="22" strokeLinecap="round" />
    <path d="M64 56 C20 52 22 112 80 122" fill="none" stroke="#f59e0b" strokeWidth="10" strokeLinecap="round" />
    <path d="M176 56 C220 52 218 112 160 122" fill="none" stroke={K} strokeWidth="22" strokeLinecap="round" />
    <path d="M176 56 C220 52 218 112 160 122" fill="none" stroke="#f59e0b" strokeWidth="10" strokeLinecap="round" />
    <path d="M110 150 L130 150 L136 184 L104 184 Z" fill="url(#kupa-g)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <path d="M54 24 L186 24 C186 90 164 146 120 146 C76 146 54 90 54 24 Z" fill="url(#kupa-g)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <rect x="70" y="184" width="100" height="32" rx="8" fill="url(#kupa-b)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <rect x="86" y="194" width="68" height="8" rx="4" fill="#fbbf24" />
    <path d="M72 38 C72 80 84 112 104 126" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" opacity=".5" />
    <path d="M120 50 L127 66 L144 67 L131 78 L135 94 L120 85 L105 94 L109 78 L96 67 L113 66 Z" fill="#fff" opacity=".6" />
  </svg>
)

const Tac: React.FC = () => (
  <svg viewBox="0 0 240 240" width="100%" height="100%">
    <defs>
      <Grad id="tac-g" a="#fef08a" b="#d97706" />
      <Grad id="tac-r" a="#fda4af" b="#be123c" />
      <Grad id="tac-m" a="#93c5fd" b="#1d4ed8" />
    </defs>
    <path d="M30 70 L76 114 L120 52 L164 114 L210 70 L192 176 L48 176 Z" fill="url(#tac-g)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <rect x="44" y="176" width="152" height="34" rx="9" fill="url(#tac-g)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <circle cx="30" cy="66" r="13" fill="url(#tac-r)" stroke={K} strokeWidth="5" />
    <circle cx="120" cy="46" r="14" fill="url(#tac-r)" stroke={K} strokeWidth="5" />
    <circle cx="210" cy="66" r="13" fill="url(#tac-r)" stroke={K} strokeWidth="5" />
    <path d="M120 112 L136 138 L120 164 L104 138 Z" fill="url(#tac-m)" stroke={K} strokeWidth="5" strokeLinejoin="round" />
    <circle cx="70" cy="193" r="7" fill="url(#tac-r)" stroke={K} strokeWidth="3" />
    <circle cx="120" cy="193" r="7" fill="url(#tac-m)" stroke={K} strokeWidth="3" />
    <circle cx="170" cy="193" r="7" fill="url(#tac-r)" stroke={K} strokeWidth="3" />
    <path d="M58 94 L74 140 L62 158" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" opacity=".45" />
  </svg>
)

const Kalp: React.FC = () => (
  <svg viewBox="0 0 240 240" width="100%" height="100%">
    <defs>
      <Grad id="kalp-g" a="#fb7185" b="#be123c" />
    </defs>
    <path d="M120 216 C60 170 20 134 20 86 C20 52 46 30 74 30 C98 30 114 44 120 62 C126 44 142 30 166 30 C194 30 220 52 220 86 C220 134 180 170 120 216 Z" fill="url(#kalp-g)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <path d="M44 92 C42 66 60 50 80 52" fill="none" stroke="#fff" strokeWidth="11" strokeLinecap="round" opacity=".5" />
    <circle cx="48" cy="116" r="6" fill="#fff" opacity=".5" />
  </svg>
)

const Gozyasi: React.FC = () => (
  <svg viewBox="0 0 240 240" width="100%" height="100%">
    <defs>
      <Grad id="gozyasi-g" a="#7dd3fc" b="#1d4ed8" />
    </defs>
    <path d="M120 18 C150 66 192 110 192 150 C192 192 160 220 120 220 C80 220 48 192 48 150 C48 110 90 66 120 18 Z" fill="url(#gozyasi-g)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <path d="M78 150 C78 128 92 108 104 92" fill="none" stroke="#fff" strokeWidth="12" strokeLinecap="round" opacity=".5" />
    <circle cx="82" cy="176" r="6" fill="#fff" opacity=".5" />
  </svg>
)

const Beyin: React.FC = () => {
  const lobes: [number, number, number][] = [
    [78, 92, 40], [128, 74, 42], [172, 100, 38], [58, 142, 36], [112, 128, 44], [170, 148, 38], [108, 176, 34], [146, 186, 28],
  ]
  return (
    <svg viewBox="0 0 240 240" width="100%" height="100%">
      <defs>
        <linearGradient id="beyin-g" gradientUnits="userSpaceOnUse" x1="0" y1="30" x2="0" y2="215">
          <stop offset="0" stopColor="#fbcfe8" />
          <stop offset="1" stopColor="#ec4899" />
        </linearGradient>
      </defs>
      {lobes.map(([x, y, r], i) => <circle key={'s' + i} cx={x} cy={y} r={r} fill={K} stroke={K} strokeWidth="12" />)}
      <rect x="116" y="170" width="26" height="46" rx="12" fill={K} stroke={K} strokeWidth="12" />
      <rect x="116" y="170" width="26" height="46" rx="12" fill="#f472b6" />
      {lobes.map(([x, y, r], i) => <circle key={'f' + i} cx={x} cy={y} r={r} fill="url(#beyin-g)" />)}
      <g fill="none" stroke="#be185d" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M122 40 C108 70 132 86 118 110 C108 128 124 140 114 160" />
        <path d="M44 100 C66 94 70 114 90 108" />
        <path d="M90 140 C104 150 122 138 140 148" />
        <path d="M150 86 C166 92 168 112 190 112" />
        <path d="M150 168 C170 160 186 168 196 156" />
        <path d="M62 150 C74 168 92 164 98 182" />
      </g>
      <path d="M62 78 C70 58 92 50 110 54" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity=".5" />
    </svg>
  )
}

const Goz: React.FC = () => (
  <svg viewBox="0 0 240 240" width="100%" height="100%">
    <defs>
      <Grad id="goz-w" a="#ffffff" b="#cbd5e1" />
      <radialGradient id="goz-i" cx=".4" cy=".35" r=".8">
        <stop offset="0" stopColor="#67e8f9" />
        <stop offset="1" stopColor="#1d4ed8" />
      </radialGradient>
    </defs>
    <path d="M12 120 C50 56 190 56 228 120 C190 184 50 184 12 120 Z" fill="url(#goz-w)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <circle cx="120" cy="120" r="46" fill="url(#goz-i)" stroke={K} strokeWidth="6" />
    <circle cx="120" cy="120" r="20" fill="#0b1220" />
    <circle cx="104" cy="102" r="10" fill="#fff" opacity=".9" />
    <path d="M60 86 C84 70 116 66 140 68" fill="none" stroke="#fff" strokeWidth="0" />
    <path d="M44 62 L56 82 M84 44 L90 68 M156 44 L150 68 M196 62 L184 82" stroke={K} strokeWidth="6" strokeLinecap="round" />
  </svg>
)

const Uyari: React.FC = () => (
  <svg viewBox="0 0 240 240" width="100%" height="100%">
    <defs>
      <Grad id="uyari-g" a="#fde047" b="#f59e0b" />
    </defs>
    <path d="M120 24 L218 196 L22 196 Z" fill="url(#uyari-g)" stroke={K} strokeWidth="18" strokeLinejoin="round" />
    <path d="M120 24 L218 196 L22 196 Z" fill="url(#uyari-g)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <path d="M110 80 L130 80 L127 142 L113 142 Z" fill={K} stroke={K} strokeWidth="10" strokeLinejoin="round" />
    <circle cx="120" cy="168" r="11" fill={K} />
    <path d="M100 66 L68 124" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" opacity=".5" />
  </svg>
)

const Ates: React.FC = () => (
  <svg viewBox="0 0 240 240" width="100%" height="100%">
    <defs>
      <Grad id="ates-g" a="#fb923c" b="#dc2626" />
      <Grad id="ates-i" a="#fef08a" b="#f59e0b" />
    </defs>
    <path d="M124 14 C130 52 188 84 188 150 C188 190 158 220 120 220 C80 220 52 192 52 152 C52 124 68 108 80 90 C84 112 96 120 104 120 C100 80 112 44 124 14 Z" fill="url(#ates-g)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <path d="M122 120 C128 140 158 152 158 178 C158 198 142 210 122 210 C100 210 84 198 84 178 C84 160 100 150 108 134 C112 144 118 146 122 146 C120 136 120 128 122 120 Z" fill="url(#ates-i)" />
    <path d="M70 140 C68 160 72 176 82 190" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" opacity=".4" />
  </svg>
)

const Bomba: React.FC = () => (
  <svg viewBox="0 0 240 240" width="100%" height="100%">
    <defs>
      <radialGradient id="bomba-g" cx=".35" cy=".3" r=".9">
        <stop offset="0" stopColor="#475569" />
        <stop offset="1" stopColor="#0f172a" />
      </radialGradient>
      <Grad id="bomba-c" a="#94a3b8" b="#475569" />
    </defs>
    <path d="M140 62 C150 36 176 30 196 40" fill="none" stroke={K} strokeWidth="14" strokeLinecap="round" />
    <path d="M140 62 C150 36 176 30 196 40" fill="none" stroke="#d6b88a" strokeWidth="5" strokeLinecap="round" />
    <circle cx="106" cy="144" r="72" fill="url(#bomba-g)" stroke={K} strokeWidth="6" />
    <rect x="86" y="58" width="56" height="34" rx="8" transform="rotate(30 114 75)" fill="url(#bomba-c)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <path d="M200 14 L206 30 L222 28 L210 40 L220 54 L204 48 L194 62 L192 46 L176 40 L192 34 Z" fill="#fde047" stroke={K} strokeWidth="4" strokeLinejoin="round" />
    <circle cx="200" cy="40" r="6" fill="#ef4444" />
    <path d="M58 128 C58 104 74 88 94 84" fill="none" stroke="#fff" strokeWidth="11" strokeLinecap="round" opacity=".45" />
  </svg>
)

const Kahve: React.FC = () => (
  <svg viewBox="0 0 240 240" width="100%" height="100%">
    <defs>
      <Grad id="kahve-g" a="#ffffff" b="#cbd5e1" />
      <Grad id="kahve-k" a="#a16207" b="#451a03" />
    </defs>
    <path d="M60 36 C46 50 74 62 60 80 M100 30 C86 44 114 58 100 78 M140 36 C126 50 154 62 140 80" fill="none" stroke="#94a3b8" strokeWidth="9" strokeLinecap="round" />
    <path d="M178 112 C230 104 226 176 172 172" fill="none" stroke={K} strokeWidth="24" strokeLinecap="round" />
    <path d="M178 112 C230 104 226 176 172 172" fill="none" stroke="#e2e8f0" strokeWidth="12" strokeLinecap="round" />
    <path d="M36 98 L184 98 L174 160 C170 182 156 190 136 190 L84 190 C64 190 50 182 46 160 Z" fill="url(#kahve-g)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <ellipse cx="110" cy="98" rx="74" ry="10" fill="url(#kahve-k)" stroke={K} strokeWidth="5" />
    <ellipse cx="110" cy="212" rx="96" ry="12" fill="url(#kahve-g)" stroke={K} strokeWidth="6" />
    <path d="M52 114 L58 156" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
    <rect x="68" y="132" width="84" height="12" rx="6" fill="#3b82f6" opacity=".6" />
  </svg>
)

const Cay: React.FC = () => (
  <svg viewBox="0 0 240 240" width="100%" height="100%">
    <defs>
      <Grad id="cay-g" a="#f87171" b="#7f1d1d" />
      <Grad id="cay-c" a="#f8fafc" b="#cbd5e1" />
    </defs>
    <path d="M100 18 C88 32 110 40 100 56 M138 22 C126 36 148 44 138 58" fill="none" stroke="#94a3b8" strokeWidth="8" strokeLinecap="round" />
    <path d="M62 66 C62 90 90 98 90 126 C90 150 72 160 72 176 L168 176 C168 160 150 150 150 126 C150 98 178 90 178 66 Z" fill="#e0f2fe" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <path d="M65.500 76 C66 92 94 100 94 126 C94 150 76 160 76 172 L164 172 C164 160 146 150 146 126 C146 100 174 92 174.500 76 Z" fill="url(#cay-g)" />
    <path d="M62 66 L178 66" stroke={K} strokeWidth="6" strokeLinecap="round" />
    <ellipse cx="120" cy="196" rx="86" ry="18" fill="url(#cay-c)" stroke={K} strokeWidth="6" />
    <ellipse cx="120" cy="190" rx="56" ry="9" fill="#94a3b8" opacity=".5" />
    <path d="M80 82 C80 96 88 104 94 112" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".6" />
    <path d="M84 138 C86 152 80 162 78 170" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".6" />
  </svg>
)

const Ekmek: React.FC = () => (
  <svg viewBox="0 0 240 240" width="100%" height="100%">
    <defs>
      <Grad id="ekmek-g" a="#fcd34d" b="#b45309" />
      <Grad id="ekmek-k" a="#fef3c7" b="#f59e0b" />
    </defs>
    <path d="M40 110 C20 60 70 34 120 34 C170 34 220 60 200 110 C206 120 206 150 196 178 C190 198 170 204 120 204 C70 204 50 198 44 178 C34 150 34 120 40 110 Z" fill="url(#ekmek-g)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <path d="M60 72 C64 60 76 54 88 66 L72 112 C60 112 54 90 60 72 Z" fill="url(#ekmek-k)" stroke={K} strokeWidth="5" strokeLinejoin="round" />
    <path d="M104 62 C108 50 122 48 130 60 L116 112 C102 112 96 82 104 62 Z" fill="url(#ekmek-k)" stroke={K} strokeWidth="5" strokeLinejoin="round" />
    <path d="M146 66 C152 56 168 58 172 72 L162 112 C148 112 140 86 146 66 Z" fill="url(#ekmek-k)" stroke={K} strokeWidth="5" strokeLinejoin="round" />
    <path d="M52 140 C52 160 58 176 66 186" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" opacity=".4" />
  </svg>
)

const Tencere: React.FC = () => (
  <svg viewBox="0 0 240 240" width="100%" height="100%">
    <defs>
      <Grad id="tencere-g" a="#cbd5e1" b="#64748b" />
      <Grad id="tencere-l" a="#e2e8f0" b="#94a3b8" />
    </defs>
    <path d="M86 14 C74 28 98 36 86 52 M122 10 C110 24 134 32 122 48 M158 14 C146 28 170 36 158 52" fill="none" stroke="#94a3b8" strokeWidth="8" strokeLinecap="round" />
    <rect x="10" y="120" width="36" height="22" rx="10" fill="#475569" stroke={K} strokeWidth="6" />
    <rect x="194" y="120" width="36" height="22" rx="10" fill="#475569" stroke={K} strokeWidth="6" />
    <path d="M36 108 L204 108 L196 190 C194 206 184 214 168 214 L72 214 C56 214 46 206 44 190 Z" fill="url(#tencere-g)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <path d="M30 108 C30 74 70 62 120 62 C170 62 210 74 210 108 Z" fill="url(#tencere-l)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <circle cx="120" cy="58" r="12" fill="#475569" stroke={K} strokeWidth="5" />
    <path d="M48 96 C54 80 78 72 100 70" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity=".5" />
    <path d="M56 130 L62 190" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity=".4" />
  </svg>
)

export const IKON_B: Record<string, React.FC> = {
  para: Para,
  altin: Altin,
  cuzdan: Cuzdan,
  'kredi-karti': KrediKarti,
  'grafik-yukari': GrafikYukari,
  'grafik-asagi': GrafikAsagi,
  hediye: Hediye,
  kupa: Kupa,
  tac: Tac,
  kalp: Kalp,
  gozyasi: Gozyasi,
  beyin: Beyin,
  goz: Goz,
  uyari: Uyari,
  ates: Ates,
  bomba: Bomba,
  kahve: Kahve,
  cay: Cay,
  ekmek: Ekmek,
  tencere: Tencere,
}
