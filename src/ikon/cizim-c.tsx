// Kelimede beliren ikonlar — C takımı (uzay, bilim, doğa). Kodla çizildi, telif yok, emoji yok.
// Stil: viewBox 0 0 240 240 · kalın koyu kontur #172033 · iki tonlu geçiş · bir beyaz parlama · id'ler ikon adıyla öneklenir.
import React from 'react'

const K = '#172033'

const S: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 240 240" width="100%" height="100%">{children}</svg>
)

const Gr: React.FC<{ id: string; a: string; b: string; h?: boolean }> = ({ id, a, b, h }) => (
  <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>
    <stop offset="0" stopColor={a} />
    <stop offset="1" stopColor={b} />
  </linearGradient>
)

// dört uçlu parıltı
const Parilti: React.FC<{ x: number; y: number; s: number; fill?: string }> = ({ x, y, s, fill = '#fde047' }) => (
  <path
    transform={`translate(${x} ${y})`}
    d={`M0 ${-s} Q0 0 ${s} 0 Q0 0 0 ${s} Q0 0 ${-s} 0 Q0 0 0 ${-s} Z`}
    fill={fill} stroke={K} strokeWidth="3.5" strokeLinejoin="round"
  />
)

const Roket: React.FC = () => (
  <S>
    <defs>
      <Gr id="roket-g" a="#ffffff" b="#b6c3d6" h />
      <Gr id="roket-r" a="#fb7185" b="#be123c" />
      <Gr id="roket-f" a="#fde047" b="#f97316" />
      <Gr id="roket-w" a="#7dd3fc" b="#2563eb" />
      <clipPath id="roket-c"><path d="M120 24 C152 54 158 100 152 142 L88 142 C82 100 88 54 120 24Z" /></clipPath>
    </defs>
    <g transform="translate(120 120) scale(1.12) translate(-120 -120) rotate(42 120 120) translate(0 -6)">
      {/* alev */}
      <path d="M100 150 Q96 196 120 226 Q144 196 140 150 Z" fill="url(#roket-f)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
      <path d="M110 154 Q108 184 120 204 Q132 184 130 154 Z" fill="#fff7c2" />
      {/* kanatlar */}
      <path d="M92 104 Q66 124 62 160 L64 174 L98 150 Z" fill="url(#roket-r)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
      <path d="M148 104 Q174 124 178 160 L176 174 L142 150 Z" fill="url(#roket-r)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
      {/* nozul */}
      <rect x="102" y="138" width="36" height="18" rx="6" fill="#64748b" stroke={K} strokeWidth="6" strokeLinejoin="round" />
      {/* gövde */}
      <path d="M120 24 C152 54 158 100 152 142 L88 142 C82 100 88 54 120 24Z" fill="url(#roket-g)" />
      <g clipPath="url(#roket-c)">
        <rect x="80" y="14" width="80" height="62" fill="url(#roket-r)" />
        <rect x="80" y="118" width="80" height="12" fill="url(#roket-r)" opacity=".9" />
      </g>
      <path d="M120 24 C152 54 158 100 152 142 L88 142 C82 100 88 54 120 24Z" fill="none" stroke={K} strokeWidth="6" strokeLinejoin="round" />
      <circle cx="120" cy="96" r="17" fill="url(#roket-w)" stroke={K} strokeWidth="6" />
      <path d="M110 92 Q114 84 122 86" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".7" />
      <path d="M100 70 Q96 96 98 122" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".45" />
    </g>
  </S>
)

const Gezegen: React.FC = () => (
  <S>
    <defs>
      <Gr id="gezegen-g" a="#c4b5fd" b="#6d28d9" />
      <Gr id="gezegen-r" a="#fef08a" b="#f59e0b" h />
      <clipPath id="gezegen-c"><circle cx="120" cy="120" r="52" /></clipPath>
      <clipPath id="gezegen-on"><rect x="0" y="120" width="240" height="120" /></clipPath>
    </defs>
    <g transform="rotate(-22 120 120)">
      {/* arka halka */}
      <ellipse cx="120" cy="120" rx="102" ry="30" fill="none" stroke={K} strokeWidth="24" />
      <ellipse cx="120" cy="120" rx="102" ry="30" fill="none" stroke="url(#gezegen-r)" strokeWidth="12" />
      {/* gezegen */}
      <circle cx="120" cy="120" r="52" fill="url(#gezegen-g)" stroke={K} strokeWidth="6" />
      <g clipPath="url(#gezegen-c)" opacity=".35">
        <path d="M60 96 Q120 112 180 92 L180 104 Q120 126 60 110Z" fill="#fff" />
        <path d="M60 138 Q120 154 180 134 L180 146 Q120 168 60 152Z" fill="#4c1d95" />
      </g>
      <path d="M86 94 Q94 72 118 70" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".5" />
      {/* ön halka */}
      <g clipPath="url(#gezegen-on)">
        <ellipse cx="120" cy="120" rx="102" ry="30" fill="none" stroke={K} strokeWidth="24" />
        <ellipse cx="120" cy="120" rx="102" ry="30" fill="none" stroke="url(#gezegen-r)" strokeWidth="12" />
      </g>
    </g>
    <Parilti x={40} y={46} s={11} fill="#fff" />
  </S>
)

const Dunya: React.FC = () => (
  <S>
    <defs>
      <Gr id="dunya-g" a="#60c5fa" b="#1d4ed8" />
      <Gr id="dunya-y" a="#86efac" b="#16a34a" />
      <clipPath id="dunya-c"><circle cx="120" cy="120" r="92" /></clipPath>
    </defs>
    <circle cx="120" cy="120" r="92" fill="url(#dunya-g)" />
    <g clipPath="url(#dunya-c)">
      <path d="M52 78 Q78 48 116 62 Q136 80 118 102 Q104 124 84 116 Q70 128 54 110 Q42 92 52 78Z" fill="url(#dunya-y)" stroke={K} strokeWidth="5" strokeLinejoin="round" />
      <path d="M138 126 Q166 108 196 128 Q206 160 176 182 Q150 184 144 158 Q132 142 138 126Z" fill="url(#dunya-y)" stroke={K} strokeWidth="5" strokeLinejoin="round" />
      <path d="M92 150 Q116 144 126 164 Q124 196 102 206 Q82 190 92 150Z" fill="url(#dunya-y)" stroke={K} strokeWidth="5" strokeLinejoin="round" />
      <path d="M150 42 Q176 36 188 58 Q172 76 152 68Z" fill="url(#dunya-y)" stroke={K} strokeWidth="5" strokeLinejoin="round" />
      <path d="M56 40 Q90 20 140 22 Q70 40 40 96 Z" fill="#fff" opacity=".4" />
    </g>
    <circle cx="120" cy="120" r="92" fill="none" stroke={K} strokeWidth="6" />
  </S>
)

const Yildiz: React.FC = () => (
  <S>
    <defs>
      <Gr id="yildiz-g" a="#fef08a" b="#f59e0b" />
    </defs>
    <path
      d="M120 33 L142.3 94.3 L207.5 96.6 L156.1 136.7 L174.1 199.4 L120 163 L65.9 199.4 L83.9 136.7 L32.5 96.6 L97.7 94.3 Z"
      fill="url(#yildiz-g)" stroke={K} strokeWidth="6" strokeLinejoin="round"
    />
    <path d="M120 52 L137 100 L120 108 L103 100 Z" fill="#fff" opacity=".4" />
    <path d="M52 100 L92 102 L84 114Z" fill="#fff" opacity=".3" />
    <Parilti x={36} y={38} s={16} fill="#fff" />
    <Parilti x={206} y={48} s={13} fill="#fef08a" />
    <Parilti x={208} y={188} s={15} fill="#fff" />
    <Parilti x={34} y={194} s={11} fill="#fef08a" />
  </S>
)

const Uydu: React.FC = () => (
  <S>
    <defs>
      <Gr id="uydu-g" a="#f1f5f9" b="#94a3b8" h />
      <Gr id="uydu-p" a="#60a5fa" b="#1e40af" />
      <Gr id="uydu-a" a="#fde047" b="#d97706" />
    </defs>
    <g transform="translate(120 120) scale(1.06) translate(-120 -92) rotate(-24 120 92)">
      {/* güneş panelleri */}
      <rect x="86" y="108" width="12" height="14" fill="#64748b" stroke={K} strokeWidth="5" />
      <rect x="142" y="108" width="12" height="14" fill="#64748b" stroke={K} strokeWidth="5" />
      <rect x="22" y="88" width="64" height="54" rx="4" fill="url(#uydu-p)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
      <rect x="154" y="88" width="64" height="54" rx="4" fill="url(#uydu-p)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
      <path d="M54 90 V140 M22 115 H86 M186 90 V140 M154 115 H218" stroke="#fff" strokeWidth="3" opacity=".6" />
      <path d="M28 94 L46 94 L28 126Z M160 94 L178 94 L160 126Z" fill="#fff" opacity=".3" />
      {/* anten */}
      <path d="M120 84 V66" stroke={K} strokeWidth="6" strokeLinecap="round" />
      <path d="M90 44 Q120 86 150 44 Z" fill="url(#uydu-g)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
      <path d="M120 66 V28" stroke={K} strokeWidth="5" strokeLinecap="round" />
      <circle cx="120" cy="26" r="7" fill="#fb7185" stroke={K} strokeWidth="5" />
      {/* gövde */}
      <rect x="94" y="82" width="52" height="68" rx="9" fill="url(#uydu-g)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
      <rect x="94" y="116" width="52" height="16" fill="url(#uydu-a)" stroke={K} strokeWidth="4" />
      <circle cx="120" cy="100" r="8" fill="#38bdf8" stroke={K} strokeWidth="4" />
      <path d="M101 88 L101 110" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".5" />
    </g>
  </S>
)

const Teleskop: React.FC = () => (
  <S>
    <defs>
      <Gr id="teleskop-g" a="#60a5fa" b="#1e3a8a" />
      <Gr id="teleskop-k" a="#fcd34d" b="#b45309" />
      <Gr id="teleskop-c" a="#7dd3fc" b="#0369a1" />
    </defs>
    {/* sehpa */}
    <g strokeLinecap="round">
      <path d="M118 128 L70 220" stroke={K} strokeWidth="17" />
      <path d="M118 128 L70 220" stroke="#94a3b8" strokeWidth="7" />
      <path d="M122 128 L172 220" stroke={K} strokeWidth="17" />
      <path d="M122 128 L172 220" stroke="#94a3b8" strokeWidth="7" />
      <path d="M120 128 L120 220" stroke={K} strokeWidth="17" />
      <path d="M120 128 L120 220" stroke="#cbd5e1" strokeWidth="7" />
    </g>
    <g transform="translate(0 4) rotate(-32 120 94)">
      {/* tüp */}
      <rect x="50" y="102" width="18" height="18" rx="4" transform="translate(0 -8)" fill="#475569" stroke={K} strokeWidth="6" />
      <rect x="64" y="78" width="98" height="34" rx="8" transform="translate(0 4)" fill="url(#teleskop-g)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
      <rect x="150" y="68" width="40" height="52" rx="8" transform="translate(0 6)" fill="url(#teleskop-k)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
      <ellipse cx="190" cy="100" rx="7" ry="19" fill="url(#teleskop-c)" stroke={K} strokeWidth="4" />
      <path d="M74 88 L146 88" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".45" transform="translate(0 4)" />
      <rect x="96" y="82" width="8" height="34" fill="#fcd34d" stroke={K} strokeWidth="3" transform="translate(0 4)" />
    </g>
    <circle cx="120" cy="124" r="13" fill="#64748b" stroke={K} strokeWidth="6" />
    <Parilti x={196} y={50} s={11} fill="#fff" />
  </S>
)

const Dna: React.FC = () => {
  const N = 60
  const pts = (ph: number) =>
    Array.from({ length: N + 1 }, (_, i) => {
      const y = 18 + (204 * i) / N
      const x = 120 + 44 * Math.sin((i / N) * Math.PI * 4 + ph)
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`
    }).join(' ')
  const rungs = Array.from({ length: 15 }, (_, k) => {
    const i = 2 + k * 4 - (k % 2 ? 0 : 0)
    const y = 18 + (204 * (i - 0)) / N
    const xa = 120 + 44 * Math.sin((i / N) * Math.PI * 4)
    const xb = 120 - 44 * Math.sin((i / N) * Math.PI * 4)
    return { y, xa, xb, c: k % 2 ? '#fbbf24' : '#34d399' }
  }).filter((r) => Math.abs(r.xa - r.xb) > 30 && r.y < 222)
  return (
    <S>
      <defs>
        <linearGradient id="dna-a" gradientUnits="userSpaceOnUse" x1="0" y1="18" x2="0" y2="222"><stop offset="0" stopColor="#60a5fa" /><stop offset="1" stopColor="#4338ca" /></linearGradient>
        <linearGradient id="dna-b" gradientUnits="userSpaceOnUse" x1="0" y1="18" x2="0" y2="222"><stop offset="0" stopColor="#f9a8d4" /><stop offset="1" stopColor="#db2777" /></linearGradient>
      </defs>
      <g transform="rotate(28 120 120)">
        {rungs.map((r, i) => (
          <g key={i}>
            <line x1={r.xa} y1={r.y} x2={r.xb} y2={r.y} stroke={K} strokeWidth="13" strokeLinecap="round" />
            <line x1={r.xa} y1={r.y} x2={r.xb} y2={r.y} stroke={r.c} strokeWidth="6" strokeLinecap="round" />
          </g>
        ))}
        <path d={pts(0)} fill="none" stroke={K} strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
        <path d={pts(Math.PI)} fill="none" stroke={K} strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
        <path d={pts(0)} fill="none" stroke="url(#dna-a)" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <path d={pts(Math.PI)} fill="none" stroke="url(#dna-b)" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <path d={pts(0)} fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".4" transform="translate(-3 -2)" />
      </g>
    </S>
  )
}

const Mikroskop: React.FC = () => (
  <S>
    <defs>
      <Gr id="mikroskop-g" a="#4b5d7a" b="#1e293b" h />
      <Gr id="mikroskop-t" a="#f1f5f9" b="#94a3b8" h />
      <Gr id="mikroskop-l" a="#5eead4" b="#0d9488" />
    </defs>
    {/* kol */}
    <path d="M160 204 C204 196 214 128 168 86" fill="none" stroke={K} strokeWidth="28" strokeLinecap="round" />
    <path d="M160 204 C204 196 214 128 168 86" fill="none" stroke="url(#mikroskop-l)" strokeWidth="16" strokeLinecap="round" />
    {/* taban */}
    <rect x="50" y="196" width="130" height="24" rx="9" fill="url(#mikroskop-l)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    {/* sahne */}
    <rect x="68" y="164" width="84" height="14" rx="5" fill="url(#mikroskop-g)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <rect x="88" y="157" width="44" height="8" rx="2" fill="#bae6fd" stroke={K} strokeWidth="3.5" />
    <path d="M110 178 V196" stroke={K} strokeWidth="8" />
    {/* tüp */}
    <g transform="rotate(20 112 80)">
      <rect x="98" y="14" width="28" height="20" rx="5" fill="url(#mikroskop-g)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
      <rect x="90" y="30" width="44" height="92" rx="9" fill="url(#mikroskop-t)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
      <rect x="90" y="62" width="44" height="12" fill="#2dd4bf" stroke={K} strokeWidth="4" />
      <rect x="99" y="120" width="26" height="26" rx="5" fill="url(#mikroskop-g)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
      <path d="M99 40 L99 108" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".5" />
    </g>
    <path d="M148 94 L176 100" stroke={K} strokeWidth="14" strokeLinecap="round" />
    <path d="M148 94 L176 100" stroke="#cbd5e1" strokeWidth="6" strokeLinecap="round" />
  </S>
)

const Virus: React.FC = () => {
  const sp = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2 + 0.2
    return { x1: 120 + 48 * Math.cos(a), y1: 120 + 48 * Math.sin(a), x2: 120 + 74 * Math.cos(a), y2: 120 + 74 * Math.sin(a), tx: 120 + 80 * Math.cos(a), ty: 120 + 80 * Math.sin(a) }
  })
  return (
    <S>
      <defs>
        <Gr id="virus-g" a="#bef264" b="#16a34a" />
        <Gr id="virus-s" a="#fda4af" b="#e11d48" />
      </defs>
      {sp.map((s, i) => (
        <g key={i}>
          <line x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke={K} strokeWidth="15" strokeLinecap="round" />
          <line x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke="#16a34a" strokeWidth="5" strokeLinecap="round" />
          <circle cx={s.tx} cy={s.ty} r="13" fill="url(#virus-s)" stroke={K} strokeWidth="5.5" />
        </g>
      ))}
      <circle cx="120" cy="120" r="56" fill="url(#virus-g)" stroke={K} strokeWidth="6" />
      <circle cx="98" cy="108" r="9" fill="#15803d" opacity=".55" />
      <circle cx="140" cy="132" r="12" fill="#15803d" opacity=".55" />
      <circle cx="132" cy="96" r="6" fill="#15803d" opacity=".55" />
      <circle cx="104" cy="144" r="6" fill="#15803d" opacity=".55" />
      <path d="M82 98 Q90 76 112 70" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".5" />
    </S>
  )
}

const Ay: React.FC = () => (
  <S>
    <defs>
      <Gr id="ay-g" a="#fef9c3" b="#f5b82e" />
      <Gr id="ay-b" a="#fde68a" b="#d99a0b" />
    </defs>
    <g transform="translate(4 0)">
      <path d="M150 32 A90 90 0 1 0 198 168 A80 80 0 0 1 150 32 Z" fill="url(#ay-g)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
      <circle cx="66" cy="132" r="13" fill="url(#ay-b)" stroke={K} strokeWidth="4" />
      <circle cx="84" cy="176" r="9" fill="url(#ay-b)" stroke={K} strokeWidth="4" />
      <circle cx="74" cy="78" r="8" fill="url(#ay-b)" stroke={K} strokeWidth="4" />
      <path d="M52 100 Q58 64 92 44" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".5" />
    </g>
    <Parilti x={176} y={92} s={17} fill="#fde047" />
    <Parilti x={196} y={148} s={11} fill="#fff" />
    <Parilti x={150} y={124} s={8} fill="#fff" />
  </S>
)

const KumSaati: React.FC = () => (
  <S>
    <defs>
      <Gr id="kum-saati-g" a="#e0f2fe" b="#7dd3fc" />
      <Gr id="kum-saati-s" a="#fde047" b="#f59e0b" />
      <Gr id="kum-saati-k" a="#f59e3a" b="#92400e" />
      <clipPath id="kum-saati-c"><path d="M74 36 L166 36 C166 92 130 106 120 120 C130 134 166 148 166 204 L74 204 C74 148 110 134 120 120 C110 106 74 92 74 36Z" /></clipPath>
    </defs>
    <path d="M74 36 L166 36 C166 92 130 106 120 120 C130 134 166 148 166 204 L74 204 C74 148 110 134 120 120 C110 106 74 92 74 36Z" fill="url(#kum-saati-g)" />
    <g clipPath="url(#kum-saati-c)">
      <path d="M70 70 L170 70 C158 96 130 106 120 114 C110 106 82 96 70 70Z" fill="url(#kum-saati-s)" />
      <path d="M62 204 L62 196 Q80 174 120 150 Q160 174 178 196 L178 204Z" fill="url(#kum-saati-s)" />
      <path d="M120 112 V152" stroke="#f59e0b" strokeWidth="5" />
    </g>
    <path d="M74 36 L166 36 C166 92 130 106 120 120 C130 134 166 148 166 204 L74 204 C74 148 110 134 120 120 C110 106 74 92 74 36Z" fill="none" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <path d="M86 50 C88 78 100 92 108 102" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".6" />
    <path d="M86 186 C86 170 94 160 100 154" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".5" />
    <rect x="56" y="18" width="128" height="22" rx="8" fill="url(#kum-saati-k)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <rect x="56" y="200" width="128" height="22" rx="8" fill="url(#kum-saati-k)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <path d="M66 25 H110" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity=".45" />
  </S>
)

const Buz: React.FC = () => (
  <S>
    <defs>
      <Gr id="buz-t" a="#f0fdff" b="#a5e8ff" />
      <Gr id="buz-l" a="#9ae0fb" b="#38bdf8" />
      <Gr id="buz-r" a="#38bdf8" b="#0b7fc2" />
    </defs>
    <g strokeLinejoin="round" strokeWidth="6" stroke={K}>
      <path d="M40 76 L120 122 L120 212 L40 166 Z" fill="url(#buz-l)" />
      <path d="M120 122 L200 76 L200 166 L120 212 Z" fill="url(#buz-r)" />
      <path d="M120 30 L200 76 L120 122 L40 76 Z" fill="url(#buz-t)" />
    </g>
    <path d="M120 48 L166 76 L120 104 L74 76 Z" fill="#fff" opacity=".55" />
    <path d="M54 92 L54 150" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".5" />
    <path d="M140 150 L178 126 M140 172 L178 150" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".35" />
    <Parilti x={206} y={40} s={13} fill="#fff" />
    <Parilti x={32} y={38} s={9} fill="#fff" />
  </S>
)

const Piramit: React.FC = () => (
  <S>
    <defs>
      <Gr id="piramit-l" a="#fde68a" b="#f2a431" />
      <Gr id="piramit-r" a="#e0922a" b="#9a4a12" />
      <Gr id="piramit-s" a="#fef08a" b="#f97316" />
      <Gr id="piramit-d" a="#fcd98a" b="#e2a33a" />
    </defs>
    {/* güneş */}
    <g stroke={K} strokeWidth="5" strokeLinecap="round">
      <path d="M50 18 V26 M50 86 V94 M16 56 H24 M76 56 H84 M26 32 L32 38 M68 74 L74 80 M26 80 L32 74 M68 38 L74 32" stroke="#f59e0b" strokeWidth="6" />
    </g>
    <circle cx="50" cy="56" r="22" fill="url(#piramit-s)" stroke={K} strokeWidth="6" />
    {/* küçük piramit */}
    <path d="M190 104 L158 190 L226 190 Z" fill="url(#piramit-r)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <path d="M190 104 L158 190 L184 190 Z" fill="url(#piramit-l)" stroke={K} strokeWidth="5" strokeLinejoin="round" />
    {/* büyük piramit */}
    <path d="M118 44 L204 190 L124 204 Z" fill="url(#piramit-r)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <path d="M118 44 L124 204 L34 190 Z" fill="url(#piramit-l)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <path d="M110 96 L74 100 M98 134 L52 142 M130 82 L168 128 M138 152 L186 172" stroke={K} strokeWidth="3.5" strokeLinecap="round" opacity=".35" fill="none" />
    <path d="M114 62 L84 120" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".5" />
    {/* kum */}
    <path d="M12 196 Q60 176 118 194 T228 188 L228 214 Q228 226 216 226 L24 226 Q12 226 12 214 Z" fill="url(#piramit-d)" stroke={K} strokeWidth="6" strokeLinejoin="round" />
  </S>
)

export const IKON_C: Record<string, React.FC> = {
  roket: Roket,
  gezegen: Gezegen,
  dunya: Dunya,
  yildiz: Yildiz,
  uydu: Uydu,
  teleskop: Teleskop,
  dna: Dna,
  mikroskop: Mikroskop,
  virus: Virus,
  ay: Ay,
  'kum-saati': KumSaati,
  buz: Buz,
  piramit: Piramit,
}
