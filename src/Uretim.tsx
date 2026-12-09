// Üretim kanallarının örnek videosu (1080x1920, 30 fps). Görsel dil KesitTV'nin aynısı: üstte siyah kanca bandı,
// karaoke altyazı (62 px, etkin kelime sarı, 3 kelime / 18 harf, duraklamada grup kapanır), sarı ilerleme çubuğu, künye.
// Altında kanala özel animasyon (gorseller.tsx). Ses: kendi seslendirmemiz (Pocket TTS) + kodla üretilmiş özgün müzik
// (muzik.py) + whoosh. Ses bitince 2,8 sn "TAKİP ET" kapanışı. Videoda emoji yok (28 Kas ekip kuralı).
import React from 'react'
import { AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'
import { loadFont } from '@remotion/google-fonts/Montserrat'
import { GORSEL, Ctx, Sahneler, tr } from './gorseller'
import { Belirmeler, belirmePlani } from './ikon'
import { HatSahne, hatGorsel } from './hat'

const { fontFamily } = loadFont('normal', { weights: ['800', '900'], subsets: ['latin', 'latin-ext'] })

export type Kelime = { w: string; s: number; e: number }
export type UretimProps = {
  id: string; kanal: string; kanca: string; kunye: string; muzik: string
  sure: number; kelimeler: Kelime[]; sahne: number[]
  // üretim hattı (hat/): kanalın örnek çizimi (zemin/renk) + veriden sahneler; yoksa GORSEL[id] (elle çizilmiş örnek)
  gorsel?: string; hat?: HatSahne[]; soluk?: boolean
}

export const BAS = 0.25   // seslendirme bu kadar sonra başlar (kanca bandı önce oturur)
export const SON = 2.8    // ses bittikten sonraki kapanış
const W = 1080, BANT = 250, SARI = '#FFE500', PUNTO = 62, DURAK = 0.45, KALMA = 0.3
// Müzik (3 Ara gece): her videoya türüne uygun ayrı parça, seviyesi ve sesin altına çekilmesi (konuşurken −16 LU, aralarda −10 LU)
// muzik_hazirla.py'de dosyaya işlendi → burada volume 1.
const temiz = (s: string) => s.replace(/[.,;:…]+$/u, '').replace(/^[.,;:…]+/u, '')
const anahtar = (w: string) => w.toLocaleLowerCase('tr-TR').replace(/[^\p{L}\p{N}]+/gu, '')

export const Uretim: React.FC<UretimProps> = (p) => {
  const frame = useCurrentFrame()
  const { fps, durationInFrames } = useVideoConfig()
  const t = frame / fps
  const tv = t - BAS
  const g = React.useMemo(() => (p.hat && p.gorsel ? hatGorsel(GORSEL[p.gorsel], p.hat, p.soluk) : GORSEL[p.id]), [p.id, p.gorsel, p.hat, p.soluk])
  const an = (k: string, yedek: number, sonra: number) => {
    const kk = anahtar(k)
    const w = p.kelimeler.find((x) => x.s >= sonra && anahtar(x.w).startsWith(kk))
    return w ? w.s : yedek
  }
  const c: Ctx = { t, tv, frame, sure: p.sure, an }

  // ── altyazı grupları (ViralKlip ile aynı kural) ──
  const gruplar: Kelime[][] = []
  let cur: Kelime[] = []
  for (const w of p.kelimeler) {
    const uz = cur.reduce((a, x) => a + x.w.length + 1, 0)
    const durak = cur.length > 0 && w.s - cur[cur.length - 1].e >= DURAK
    if (cur.length && (cur.length >= 3 || uz + w.w.length > 18 || durak)) { gruplar.push(cur); cur = [] }
    cur.push(w)
  }
  if (cur.length) gruplar.push(cur)
  const grupSonu = (i: number) =>
    Math.min(gruplar[i][gruplar[i].length - 1].e + KALMA, i + 1 < gruplar.length ? gruplar[i + 1][0].s : Infinity)
  let eg = -1
  for (let i = 0; i < gruplar.length; i++) if (tv >= gruplar[i][0].s && tv < grupSonu(i)) eg = i
  const grup = eg >= 0 ? gruplar[eg] : null
  const gGiris = grup ? spring({ frame: frame - Math.round((grup[0].s + BAS) * fps), fps, config: { damping: 12, stiffness: 220, mass: 0.6 } }) : 0
  const altY = g.altyaziY ?? 1440
  // kelimede beliren görsel: altyazının altındaki boşlukta (kart merkezi altyazının 225 px altı)
  const plan = React.useMemo(() => belirmePlani(p.kelimeler, p.sahne, g.ikon), [p.kelimeler, p.sahne, g.ikon])
  const ikonY = g.ikon?.y ?? altY + 225   // künyeye değmesin (alt 44 px)

  // ── kanca bandı ──
  const kancaGiris = spring({ frame, fps, config: { damping: 11, stiffness: 160 } })
  const kp = p.kanca.length > 34 ? 58 : p.kanca.length > 24 ? 66 : 76

  // ── kapanış ──
  const ol = t - (BAS + p.sure + 0.15)
  const kap = Math.max(0, Math.min(1, ol / 0.35))
  const tk = ol > 0.3 ? spring({ frame: Math.round((ol - 0.3) * fps), fps, config: { damping: 10, stiffness: 180 } }) : 0

  return (
    <AbsoluteFill style={{ background: '#000', fontFamily, overflow: 'hidden' }}>
      {g.arka(c)}
      <div style={{ position: 'absolute', inset: 0, opacity: 1 - kap }}>
        <Sahneler g={g} c={c} sahne={p.sahne} bas={BAS} />
        {g.ust?.(c)}
      </div>

      {/* altyazı */}
      {grup && ol < 0 && (
        <div lang="tr" style={{ position: 'absolute', left: 40, right: 40, top: altY - Math.round(PUNTO * 0.54),
          display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: 34, rowGap: 2,
          transform: `scale(${0.8 + 0.2 * gGiris})`, fontWeight: 900, fontSize: PUNTO, lineHeight: 1.08 }}>
          {grup.map((w, i) => {
            const etkin = tv >= w.s && tv < (grup[i + 1]?.s ?? grupSonu(eg))
            return (
              <span key={i} style={{ display: 'inline-block', color: etkin ? SARI : '#fff',
                transform: `scale(${etkin ? 1.08 : 1})`, WebkitTextStroke: '10px #000', paintOrder: 'stroke fill',
                textShadow: '0 5px 12px rgba(0,0,0,.55)' }}>{tr(temiz(w.w))}</span>
            )
          })}
        </div>
      )}

      {/* kelimede beliren görsel */}
      {ol < 0 && <Belirmeler plan={plan} tv={tv} frame={frame} fps={fps} bas={BAS} renk={g.renk} y={ikonY} />}

      {/* kapanış: kanal adı + TAKİP ET */}
      {kap > 0 && (
        <>
          <AbsoluteFill style={{ background: `rgba(0,0,0,${0.94 * kap})` }} />
          <div lang="tr" style={{ position: 'absolute', left: 60, right: 60, top: 700, textAlign: 'center', color: '#fff', fontWeight: 900,
            fontSize: 92, lineHeight: 1.05, opacity: kap, transform: `translateY(${(1 - kap) * 40}px)` }}>{tr(p.kanal)}</div>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 980, display: 'flex', justifyContent: 'center' }}>
            <div style={{ background: g.renk, color: '#fff', fontWeight: 900, fontSize: 72, padding: '26px 72px', borderRadius: 999,
              transform: `scale(${tk * (1 + 0.04 * Math.sin(ol * 7))})`,
              boxShadow: `0 0 0 ${12 + 8 * Math.sin(ol * 7)}px rgba(255,255,255,.14)` }}>TAKİP ET</div>
          </div>
        </>
      )}

      {/* başlık bandı */}
      <div style={{ position: 'absolute', left: 0, top: 0, width: W, height: BANT, background: '#000', display: 'flex',
        alignItems: 'center', justifyContent: 'center', padding: '0 46px', boxSizing: 'border-box' }}>
        <div lang="tr" style={{ color: '#fff', fontWeight: 900, fontSize: kp, lineHeight: 1.08, textAlign: 'center',
          transform: `scale(${0.6 + 0.4 * kancaGiris})`, letterSpacing: -0.5 }}>{tr(p.kanca)}</div>
      </div>

      {/* künye + ilerleme */}
      <div style={{ position: 'absolute', right: 26, bottom: 44, color: 'rgba(255,255,255,.85)', fontWeight: 800, fontSize: 30,
        textShadow: '0 2px 6px rgba(0,0,0,.8)' }}>{p.kunye}</div>
      <div style={{ position: 'absolute', left: 0, bottom: 0, height: 12, width: `${(frame / durationInFrames) * 100}%`, background: SARI }} />

      {/* sesler */}
      <Sequence from={Math.round(BAS * fps)}><Audio src={staticFile(`ses/${p.id}.wav`)} /></Sequence>
      <Audio src={staticFile(`muzik/${p.id}.wav`)} volume={1} />
      <Sequence from={0} durationInFrames={20}><Audio src={staticFile('sfx/whoosh.wav')} volume={0.45} /></Sequence>
      {p.sahne.map((s, i) => (
        <Sequence key={i} from={Math.max(1, Math.round((BAS + s) * fps))} durationInFrames={20}>
          <Audio src={staticFile('sfx/whoosh.wav')} volume={0.28} />
        </Sequence>
      ))}
      {plan.map((b) => (
        <Sequence key={'ik' + b.n} from={Math.max(1, Math.round((BAS + b.s) * fps))} durationInFrames={15}>
          <Audio src={staticFile('sfx/pop.wav')} volume={0.2} />
        </Sequence>
      ))}
      <Sequence from={Math.round((BAS + p.sure + 0.45) * fps)} durationInFrames={15}><Audio src={staticFile('sfx/pop.wav')} volume={0.5} /></Sequence>
    </AbsoluteFill>
  )
}
