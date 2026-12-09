// Kelimede beliren ikonlar — A takımı (gündelik nesneler, teknoloji). Kodla çizildi, telif yok, emoji yok.
// Stil kuralı (bütün takımlar): viewBox 0 0 240 240 · kalın koyu kontur #172033 (5-6 px, yuvarlak birleşim) ·
// dolgular iki tonlu doğrusal geçiş (üst açık → alt koyu) · bir beyaz parlama (opaklık .35-.5) · beyaz kart üstünde okunur ·
// gradient id'leri ikon adıyla öneklenir (aynı sayfada çakışmasın).
import React from 'react'

const K = '#172033'

const Telefon: React.FC = () => (
  <svg viewBox="0 0 240 240" width="100%" height="100%">
    <defs>
      <linearGradient id="telefon-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3b4a63" /><stop offset="1" stopColor="#1e2838" /></linearGradient>
      <linearGradient id="telefon-e" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#38bdf8" /><stop offset="1" stopColor="#4f46e5" /></linearGradient>
    </defs>
    <rect x="62" y="16" width="116" height="208" rx="24" fill="url(#telefon-g)" stroke={K} strokeWidth="6" />
    <rect x="73" y="38" width="94" height="160" rx="10" fill="url(#telefon-e)" />
    <rect x="104" y="25" width="32" height="7" rx="3.5" fill="#0b1220" />
    {/* ekranda bildirim balonları */}
    <rect x="82" y="60" width="62" height="22" rx="11" fill="#fff" opacity=".92" />
    <rect x="96" y="90" width="62" height="22" rx="11" fill="#a7f3d0" />
    <rect x="82" y="120" width="48" height="22" rx="11" fill="#fff" opacity=".92" />
    <circle cx="120" cy="211" r="5" fill="#64748b" />
    <path d="M80 48 L100 48 L80 120 Z" fill="#fff" opacity=".18" />
    <path d="M70 30 Q70 22 78 20" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".45" />
  </svg>
)

const P = { stroke: K, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const }
const Gd: React.FC<{ id: string; a: string; b: string }> = ({ id, a, b }) => (
  <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
)
const S: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 240 240" width="100%" height="100%">{children}</svg>
)

const Mesaj: React.FC = () => (
  <S>
    <defs><Gd id="mesaj-g" a="#60a5fa" b="#2563eb" /></defs>
    <path d="M62 30 H178 Q216 30 216 68 V126 Q216 164 178 164 H100 L58 208 L64 164 H62 Q24 164 24 126 V68 Q24 30 62 30 Z" fill="url(#mesaj-g)" {...P} />
    <circle cx="78" cy="98" r="13" fill="#fff" /><circle cx="120" cy="98" r="13" fill="#fff" /><circle cx="162" cy="98" r="13" fill="#fff" />
    <path d="M40 66 Q42 46 66 44" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".45" />
  </S>
)

const Bilgisayar: React.FC = () => (
  <S>
    <defs><Gd id="bilgisayar-g" a="#3b4a63" b="#1e2838" /><linearGradient id="bilgisayar-e" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#67e8f9" /><stop offset="1" stopColor="#4f46e5" /></linearGradient><Gd id="bilgisayar-s" a="#cbd5e1" b="#64748b" /></defs>
    <path d="M100 158 H140 L148 192 H92 Z" fill="url(#bilgisayar-s)" {...P} />
    <rect x="66" y="188" width="108" height="22" rx="11" fill="url(#bilgisayar-s)" {...P} />
    <rect x="18" y="26" width="204" height="138" rx="18" fill="url(#bilgisayar-g)" {...P} />
    <rect x="32" y="40" width="176" height="110" rx="8" fill="url(#bilgisayar-e)" />
    <circle cx="120" cy="95" r="26" fill="#fff" opacity=".25" /><circle cx="120" cy="95" r="12" fill="#fff" opacity=".45" />
    <path d="M36 46 L96 46 L36 124 Z" fill="#fff" opacity=".35" />
  </S>
)

const Robot: React.FC = () => (
  <S>
    <defs><Gd id="robot-g" a="#5eead4" b="#0d9488" /><Gd id="robot-v" a="#334155" b="#0f172a" /></defs>
    <path d="M120 56 V30" stroke={K} strokeWidth="6" strokeLinecap="round" />
    <circle cx="120" cy="24" r="11" fill="#f43f5e" {...P} />
    <rect x="14" y="108" width="28" height="52" rx="12" fill="#14b8a6" {...P} />
    <rect x="198" y="108" width="28" height="52" rx="12" fill="#14b8a6" {...P} />
    <rect x="34" y="56" width="172" height="152" rx="40" fill="url(#robot-g)" {...P} />
    <rect x="54" y="82" width="132" height="70" rx="26" fill="url(#robot-v)" />
    <circle cx="94" cy="117" r="15" fill="#67e8f9" /><circle cx="146" cy="117" r="15" fill="#67e8f9" />
    <circle cx="99" cy="112" r="5" fill="#fff" /><circle cx="151" cy="112" r="5" fill="#fff" />
    <rect x="92" y="172" width="56" height="14" rx="7" fill="#fff" opacity=".9" />
    <path d="M50 76 Q54 64 70 64" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".5" />
  </S>
)

const Internet: React.FC = () => (
  <S>
    <defs><Gd id="internet-g" a="#38bdf8" b="#4f46e5" /></defs>
    <circle cx="120" cy="120" r="98" fill="url(#internet-g)" {...P} />
    <ellipse cx="120" cy="120" rx="42" ry="98" fill="none" stroke="#fff" strokeWidth="5" opacity=".6" />
    <path d="M24 120 H216 M36 74 Q120 96 204 74 M36 166 Q120 144 204 166" fill="none" stroke="#fff" strokeWidth="5" opacity=".6" />
    <path d="M70 84 L150 62 L120 128 L178 160 L66 162 L70 84 M120 128 L66 162" fill="none" stroke="#fff" strokeWidth="5" strokeLinejoin="round" />
    {[[70, 84], [150, 62], [120, 128], [178, 160], [66, 162]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="11" fill={i === 2 ? '#fbbf24' : '#fff'} stroke={K} strokeWidth="5" />)}
    <path d="M44 74 Q56 46 90 34" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".5" />
  </S>
)

const Kamera: React.FC = () => (
  <S>
    <defs><Gd id="kamera-g" a="#475569" b="#1e293b" /><linearGradient id="kamera-l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7dd3fc" /><stop offset="1" stopColor="#4338ca" /></linearGradient></defs>
    <path d="M78 74 L92 48 H148 L162 74 Z" fill="#334155" {...P} />
    <rect x="18" y="68" width="204" height="130" rx="26" fill="url(#kamera-g)" {...P} />
    <rect x="22" y="92" width="196" height="26" fill="#f43f5e" opacity=".0" />
    <rect x="178" y="86" width="26" height="16" rx="6" fill="#fde047" />
    <circle cx="120" cy="136" r="54" fill="#0f172a" {...P} />
    <circle cx="120" cy="136" r="40" fill="url(#kamera-l)" />
    <circle cx="120" cy="136" r="16" fill="#0f172a" opacity=".6" />
    <ellipse cx="104" cy="120" rx="12" ry="7" fill="#fff" opacity=".5" transform="rotate(-35 104 120)" />
    <circle cx="48" cy="92" r="7" fill="#f43f5e" />
  </S>
)

const Mikrofon: React.FC = () => (
  <S>
    <defs><Gd id="mikrofon-g" a="#a5b4fc" b="#4f46e5" /><Gd id="mikrofon-b" a="#64748b" b="#1e293b" /></defs>
    <path d="M52 96 V112 Q52 170 120 170 Q188 170 188 112 V96" fill="none" stroke={K} strokeWidth="18" strokeLinecap="round" />
    <path d="M52 96 V112 Q52 170 120 170 Q188 170 188 112 V96" fill="none" stroke="#94a3b8" strokeWidth="7" strokeLinecap="round" />
    <path d="M120 170 V204" stroke={K} strokeWidth="18" strokeLinecap="round" /><path d="M120 170 V204" stroke="#94a3b8" strokeWidth="7" strokeLinecap="round" />
    <rect x="70" y="205" width="100" height="18" rx="9" fill="url(#mikrofon-b)" {...P} />
    <rect x="78" y="16" width="84" height="124" rx="42" fill="url(#mikrofon-g)" {...P} />
    <path d="M80 56 H160 M80 80 H160 M80 104 H160" stroke={K} strokeWidth="4" opacity=".45" />
    <path d="M92 38 Q92 28 102 26" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".5" />
  </S>
)

const OyunKolu: React.FC = () => (
  <S>
    <defs><Gd id="oyun-kolu-g" a="#a78bfa" b="#5b21b6" /></defs>
    <path d="M68 52 H172 C198 52 212 76 218 116 C222 146 217 176 198 178 C182 180 174 166 164 150 H76 C66 166 58 180 42 178 C23 176 18 146 22 116 C28 76 42 52 68 52 Z" fill="url(#oyun-kolu-g)" {...P} />
    <rect x="64" y="86" width="16" height="50" rx="4" fill="#fff" /><rect x="47" y="103" width="50" height="16" rx="4" fill="#fff" />
    <circle cx="166" cy="82" r="10" fill="#4ade80" stroke={K} strokeWidth="4" /><circle cx="190" cy="106" r="10" fill="#f43f5e" stroke={K} strokeWidth="4" />
    <circle cx="166" cy="130" r="10" fill="#38bdf8" stroke={K} strokeWidth="4" /><circle cx="142" cy="106" r="10" fill="#fde047" stroke={K} strokeWidth="4" />
    <path d="M44 84 Q54 64 78 62" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".45" />
  </S>
)

const Saat: React.FC = () => (
  <S>
    <defs><Gd id="saat-g" a="#fb7185" b="#be123c" /><Gd id="saat-f" a="#ffffff" b="#e2e8f0" /></defs>
    <path d="M70 196 L52 218 M170 196 L188 218" stroke={K} strokeWidth="10" strokeLinecap="round" />
    <circle cx="58" cy="52" r="30" fill="#f59e0b" {...P} /><circle cx="182" cy="52" r="30" fill="#f59e0b" {...P} />
    <circle cx="120" cy="128" r="84" fill="url(#saat-g)" {...P} />
    <circle cx="120" cy="128" r="64" fill="url(#saat-f)" stroke={K} strokeWidth="5" />
    <path d="M120 78 V86 M120 170 V178 M70 128 H78 M162 128 H170" stroke={K} strokeWidth="5" strokeLinecap="round" />
    <path d="M120 128 V92 M120 128 L146 144" stroke={K} strokeWidth="8" strokeLinecap="round" fill="none" />
    <circle cx="120" cy="128" r="7" fill="#be123c" />
    <path d="M62 100 Q70 66 104 52" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".5" />
  </S>
)

const Takvim: React.FC = () => (
  <S>
    <defs><Gd id="takvim-g" a="#ffffff" b="#dbeafe" /><Gd id="takvim-h" a="#fb7185" b="#be123c" /></defs>
    <rect x="26" y="36" width="188" height="178" rx="24" fill="url(#takvim-g)" />
    <path d="M26 92 V60 Q26 36 50 36 H190 Q214 36 214 60 V92 Z" fill="url(#takvim-h)" />
    <rect x="26" y="36" width="188" height="178" rx="24" fill="none" {...P} />
    <path d="M26 92 H214" stroke={K} strokeWidth="5" />
    {[0, 1, 2].map(r => [0, 1, 2].map(c => <rect key={r * 3 + c} x={46 + c * 52} y={108 + r * 32} width="38" height="22" rx="6" fill={r === 1 && c === 1 ? '#f43f5e' : '#93c5fd'} />))}
    <rect x="68" y="16" width="16" height="40" rx="8" fill="#94a3b8" {...P} /><rect x="156" y="16" width="16" height="40" rx="8" fill="#94a3b8" {...P} />
    <path d="M40 60 Q42 48 56 48" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".5" />
  </S>
)

const Ampul: React.FC = () => (
  <S>
    <defs><Gd id="ampul-g" a="#fef08a" b="#f59e0b" /><Gd id="ampul-b" a="#cbd5e1" b="#64748b" /></defs>
    <path d="M24 100 H40 M200 100 H216 M36 52 L48 64 M204 52 L192 64" stroke="#fbbf24" strokeWidth="8" strokeLinecap="round" />
    <g transform="translate(0 12)">
      <path d="M120 24 C76 24 52 56 52 90 C52 118 70 130 80 150 V164 H160 V150 C170 130 188 118 188 90 C188 56 164 24 120 24 Z" fill="url(#ampul-g)" {...P} />
      <path d="M102 128 V112 Q102 96 120 96 Q138 96 138 112 V128" fill="none" stroke="#b45309" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="82" y="164" width="76" height="22" rx="8" fill="url(#ampul-b)" {...P} />
      <rect x="96" y="186" width="48" height="20" rx="10" fill="#475569" {...P} />
      <path d="M70 80 Q74 52 100 40" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".5" />
    </g>
  </S>
)

const Kilit: React.FC = () => (
  <S>
    <defs><Gd id="kilit-g" a="#60a5fa" b="#1d4ed8" /></defs>
    <path d="M78 104 V76 Q78 32 120 32 Q162 32 162 76 V104" fill="none" stroke={K} strokeWidth="28" strokeLinecap="round" />
    <path d="M78 104 V76 Q78 32 120 32 Q162 32 162 76 V104" fill="none" stroke="#cbd5e1" strokeWidth="16" strokeLinecap="round" />
    <rect x="38" y="100" width="164" height="112" rx="26" fill="url(#kilit-g)" {...P} />
    <circle cx="120" cy="148" r="17" fill={K} /><path d="M112 156 H128 L132 184 H108 Z" fill={K} />
    <path d="M54 130 Q54 116 70 114" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".5" />
  </S>
)

const Anahtar: React.FC = () => (
  <S>
    <defs><Gd id="anahtar-g" a="#fde047" b="#d97706" /></defs>
    <g transform="rotate(-40 120 120)">
      <path d="M96 108 H208 Q214 108 214 114 V126 Q214 132 208 132 H96 Z" fill="url(#anahtar-g)" {...P} />
      <rect x="164" y="132" width="16" height="26" rx="4" fill="url(#anahtar-g)" {...P} />
      <rect x="190" y="132" width="16" height="20" rx="4" fill="url(#anahtar-g)" {...P} />
      <circle cx="62" cy="120" r="46" fill="url(#anahtar-g)" {...P} />
      <circle cx="62" cy="120" r="17" fill="#fff" {...P} />
      <path d="M32 102 Q40 78 66 76" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".5" />
    </g>
  </S>
)

const Zarf: React.FC = () => (
  <S>
    <defs><Gd id="zarf-g" a="#ffffff" b="#bae6fd" /><Gd id="zarf-f" a="#38bdf8" b="#2563eb" /></defs>
    <rect x="18" y="50" width="204" height="142" rx="22" fill="url(#zarf-g)" {...P} />
    <path d="M26 176 L92 114 M214 176 L148 114" stroke={K} strokeWidth="5" strokeLinecap="round" opacity=".6" />
    <path d="M18 72 Q18 50 40 50 H200 Q222 50 222 72 L120 148 Z" fill="url(#zarf-f)" {...P} />
    <circle cx="120" cy="124" r="14" fill="#f43f5e" stroke={K} strokeWidth="5" />
    <path d="M44 66 Q80 62 98 76" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".5" />
  </S>
)

const Kitap: React.FC = () => (
  <S>
    <defs><Gd id="kitap-g" a="#38bdf8" b="#1d4ed8" /><Gd id="kitap-p" a="#ffffff" b="#e2e8f0" /></defs>
    <path d="M14 72 V196 Q78 184 120 212 Q162 184 226 196 V72 Z" fill="url(#kitap-g)" {...P} />
    <path d="M26 44 Q84 36 120 66 V188 Q84 160 26 168 Z" fill="url(#kitap-p)" {...P} />
    <path d="M214 44 Q156 36 120 66 V188 Q156 160 214 168 Z" fill="url(#kitap-p)" {...P} />
    <path d="M44 84 Q72 80 100 94 M44 108 Q72 104 100 118 M44 132 Q72 128 100 142 M196 84 Q168 80 140 94 M196 108 Q168 104 140 118 M196 132 Q168 128 140 142" fill="none" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
    <path d="M38 60 Q56 54 74 58" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".6" />
  </S>
)

const Ev: React.FC = () => (
  <S>
    <defs><Gd id="ev-g" a="#fef3c7" b="#fcd34d" /><Gd id="ev-r" a="#fb7185" b="#be123c" /><Gd id="ev-w" a="#7dd3fc" b="#2563eb" /></defs>
    <rect x="160" y="42" width="26" height="50" rx="4" fill="#94a3b8" {...P} />
    <rect x="40" y="100" width="160" height="108" rx="6" fill="url(#ev-g)" {...P} />
    <path d="M100 208 V164 Q100 148 116 148 H124 Q140 148 140 164 V208 Z" fill="#2563eb" {...P} />
    <circle cx="130" cy="180" r="4" fill="#fde047" />
    <rect x="52" y="128" width="34" height="34" rx="4" fill="url(#ev-w)" {...P} /><path d="M69 128 V162 M52 145 H86" stroke={K} strokeWidth="4" />
    <rect x="154" y="128" width="34" height="34" rx="4" fill="url(#ev-w)" {...P} /><path d="M171 128 V162 M154 145 H188" stroke={K} strokeWidth="4" />
    <path d="M14 112 L120 22 L226 112 Z" fill="url(#ev-r)" {...P} />
    <path d="M44 100 L112 42" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".45" />
  </S>
)

const Araba: React.FC = () => (
  <S>
    <defs><Gd id="araba-g" a="#f87171" b="#b91c1c" /></defs>
    <path d="M20 152 V128 Q20 114 36 110 L66 104 L88 70 Q94 62 106 62 H152 Q164 62 172 70 L194 104 L206 108 Q220 112 220 128 V152 Q220 164 208 164 H32 Q20 164 20 152 Z" fill="url(#araba-g)" {...P} />
    <path d="M97 76 L78 104 H120 V76 Z M130 76 V104 H184 L164 76 Z" fill="#bae6fd" stroke={K} strokeWidth="5" strokeLinejoin="round" />
    <rect x="204" y="118" width="12" height="12" rx="3" fill="#fde047" /><rect x="24" y="118" width="10" height="12" rx="3" fill="#fde68a" />
    <path d="M120 112 V124 M110 118 H128" stroke="none" />
    <circle cx="68" cy="164" r="27" fill="#1e293b" {...P} /><circle cx="68" cy="164" r="11" fill="#cbd5e1" />
    <circle cx="172" cy="164" r="27" fill="#1e293b" {...P} /><circle cx="172" cy="164" r="11" fill="#cbd5e1" />
    <path d="M46 124 Q50 114 70 112" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".5" />
  </S>
)

const Ucak: React.FC = () => (
  <S>
    <defs><Gd id="ucak-g" a="#ffffff" b="#cbd5e1" /><Gd id="ucak-w" a="#38bdf8" b="#2563eb" /></defs>
    <g transform="rotate(45 120 120)">
      <path d="M130 92 L214 150 V170 L130 140 Z" fill="url(#ucak-w)" {...P} />
      <path d="M110 92 L26 150 V170 L110 140 Z" fill="url(#ucak-w)" {...P} />
      <path d="M130 188 L168 208 V222 L130 212 Z" fill="url(#ucak-w)" {...P} />
      <path d="M110 188 L72 208 V222 L110 212 Z" fill="url(#ucak-w)" {...P} />
      <path d="M120 10 Q138 10 138 44 V196 Q138 222 120 222 Q102 222 102 196 V44 Q102 10 120 10 Z" fill="url(#ucak-g)" {...P} />
      <path d="M108 40 Q120 24 132 40 Z" fill="#38bdf8" stroke={K} strokeWidth="4" strokeLinejoin="round" />
      <path d="M112 60 V180" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".7" />
    </g>
  </S>
)

const Gemi: React.FC = () => (
  <S>
    <defs><Gd id="gemi-g" a="#fb7185" b="#be123c" /><Gd id="gemi-w" a="#38bdf8" b="#1d4ed8" /></defs>
    <g transform="translate(0 -14)">
      <rect x="96" y="52" width="48" height="42" rx="6" fill="#fde047" {...P} />
      <rect x="96" y="66" width="48" height="10" fill="#f43f5e" />
      <rect x="62" y="92" width="116" height="42" rx="8" fill="#fff" {...P} />
      <circle cx="90" cy="113" r="8" fill="#38bdf8" stroke={K} strokeWidth="4" /><circle cx="120" cy="113" r="8" fill="#38bdf8" stroke={K} strokeWidth="4" /><circle cx="150" cy="113" r="8" fill="#38bdf8" stroke={K} strokeWidth="4" />
      <path d="M20 134 H220 L196 196 Q194 202 186 202 H54 Q46 202 44 196 Z" fill="url(#gemi-g)" {...P} />
      <path d="M32 150 H208" stroke="#fff" strokeWidth="5" opacity=".4" />
      <path d="M12 210 Q34 190 58 210 T104 210 T150 210 T196 210 T236 210 V230 H12 Z" fill="url(#gemi-w)" {...P} />
    </g>
  </S>
)

const Harita: React.FC = () => (
  <S>
    <defs><Gd id="harita-a" a="#bbf7d0" b="#4ade80" /><Gd id="harita-b" a="#fef9c3" b="#bef264" /><Gd id="harita-c" a="#a5f3fc" b="#22d3ee" /><Gd id="harita-p" a="#fb7185" b="#be123c" /></defs>
    <path d="M22 70 L84 48 V190 L22 212 Z" fill="url(#harita-a)" />
    <path d="M84 48 L156 74 V214 L84 190 Z" fill="url(#harita-b)" />
    <path d="M156 74 L218 52 V194 L156 214 Z" fill="url(#harita-c)" />
    <path d="M22 70 L84 48 L156 74 L218 52 V194 L156 214 L84 190 L22 212 Z M84 48 V190 M156 74 V214" fill="none" {...P} />
    <path d="M38 176 Q56 150 70 168 M100 176 Q130 190 140 160 M172 110 Q190 96 202 110" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeDasharray="2 10" />
    <path d="M120 150 C120 150 84 114 84 88 A36 36 0 0 1 156 88 C156 114 120 150 120 150 Z" fill="url(#harita-p)" {...P} />
    <circle cx="120" cy="88" r="13" fill="#fff" stroke={K} strokeWidth="5" />
    <path d="M96 76 Q100 62 114 58" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".5" />
  </S>
)

export const IKON_A: Record<string, React.FC> = {
  telefon: Telefon,
  mesaj: Mesaj,
  bilgisayar: Bilgisayar,
  robot: Robot,
  internet: Internet,
  kamera: Kamera,
  mikrofon: Mikrofon,
  'oyun-kolu': OyunKolu,
  saat: Saat,
  takvim: Takvim,
  ampul: Ampul,
  kilit: Kilit,
  anahtar: Anahtar,
  zarf: Zarf,
  kitap: Kitap,
  ev: Ev,
  araba: Araba,
  ucak: Ucak,
  gemi: Gemi,
  harita: Harita,
}
