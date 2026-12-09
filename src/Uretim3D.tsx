// 3D Low-Poly üretim videosu (10 Ara 2026, ekip: "her kanal yeni animasyon modeliyle"). Girdi "Hat" ile BİREBİR aynı
// (UretimProps: ses, kelime zamanları, sahne zamanları, hat sahneleri) → aynı süre, aynı ses, aynı karaoke altyazı,
// aynı kanca bandı ve kapanış. Değişen tek şey sahne çizimi: 2B gorseller yerine kanal dünyasında 3D diorama (src/uc/).
// Basım yalnız GitHub'da, --gl=swangle (GPU yok); uzun video kare aralıklarına bölünüp paralel basılır (uc-boyut-deneme.yml).
import React from 'react'
import { AbsoluteFill, Audio, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'
import { ThreeCanvas } from '@remotion/three'
import { loadFont } from '@remotion/google-fonts/Montserrat'
import { BAS, Kelime, UretimProps } from './Uretim'
import { GORSEL, KanalGorsel, tr } from './gorseller'
import { HatSahne, hatGorsel } from './hat'
import { IKON, belirmePlani } from './ikon'
import { dunyaSec } from './uc/dunyalar'
import { nesneVar } from './uc/nesneler'
import { FOV, KARSI_DX, Sahne3D, Zaman, aktifSahne, damgaZamani, listeZamanlari, nesneY } from './uc/sahne'
import { kl, lin, yay } from './uc/temel'

const { fontFamily } = loadFont('normal', { weights: ['800', '900'], subsets: ['latin', 'latin-ext'] })

export type Uretim3DProps = UretimProps & { dunya?: string }

const W = 1080, BANT = 250, SARI = '#FFE500', PUNTO = 62, DURAK = 0.45, KALMA = 0.3
const ALT_Y = 1440            // 3D'de bütün kanallarda aynı yerleşim: altyazı 1440, kelime nesnesi 1665
const ETIKET_Y = 1172         // sahne yazısı: nesnenin altı, altyazının üstü
const temiz = (s: string) => s.replace(/[.,;:…]+$/u, '').replace(/^[.,;:…]+/u, '')
const anahtar = (w: string) => w.toLocaleLowerCase('tr-TR').replace(/[^\p{L}\p{N}]+/gu, '')
const pxYazi = (s: string) => (s.length > 22 ? 46 : s.length > 15 ? 54 : 60)

// Stil3D'nin onaylı etiketi: koyu cam + kanal renginde kenar
const Etiket: React.FC<{ y: number; x?: number; p: number; v: string; px?: number; genis?: number; dolu?: boolean; children: React.ReactNode }> =
  ({ y, x = 540, p, v, px = 56, genis = 960, dolu, children }) => (
    <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) translateY(${(1 - Math.min(p, 1)) * 26}px) scale(${0.6 + 0.4 * Math.min(p, 1.1)})`,
      opacity: kl(p * 1.6), width: genis, display: 'flex', justifyContent: 'center' }}>
      <div lang="tr" style={{ padding: `${Math.round(px * 0.3)}px ${Math.round(px * 0.62)}px`, borderRadius: Math.round(px * 0.45),
        background: dolu ? v : 'rgba(10,14,28,0.78)', border: `4px solid ${dolu ? 'rgba(255,255,255,0.9)' : v}`, color: '#fff',
        fontSize: px, fontWeight: 900, lineHeight: 1.1, textAlign: 'center', letterSpacing: 0.5, boxShadow: '0 12px 40px rgba(0,0,0,0.5)' }}>{children}</div>
    </div>
  )

const SahneYazisi: React.FC<{ s: HatSahne; lt: number; a: (k: string, y?: number) => number; v: string; o: number }> = ({ s, lt, a, v, o }) => {
  const y0 = (k: string | undefined, yedek: number) => (k ? a(k, yedek) : yedek)
  let icerik: React.ReactNode = null
  if (s.tur === 'sayi') {
    const hedef = Math.abs(s.sayi ?? 0)
    const n = Math.round(hedef * (1 - Math.pow(1 - lin(lt, 0.15, 1.25), 3)))
    const metin = `${s.on ? tr(s.on) : ''}${(s.sayi ?? 0) < 0 ? '-' : ''}${n.toLocaleString('tr-TR')}`
    const L = hedef.toLocaleString('tr-TR').length + (s.on?.length ?? 0) + ((s.sayi ?? 0) < 0 ? 1 : 0)
    const px = Math.min(240, Math.floor(900 / (L * 0.66)))
    const p = yay(lt, 0.15, true)
    const sonPx = Math.min(86, Math.max(48, Math.round(px * 0.42)))
    const ust = 290
    icerik = (
      <>
        <div lang="tr" style={{ position: 'absolute', left: 0, right: 0, top: ust, textAlign: 'center', fontSize: px, fontWeight: 900, lineHeight: 1.05,
          color: '#fff', whiteSpace: 'nowrap', opacity: kl(p * 1.6), transform: `scale(${0.55 + 0.45 * p})`,
          WebkitTextStroke: '10px rgba(8,12,24,0.75)', paintOrder: 'stroke fill', textShadow: `0 0 46px ${v}, 0 10px 0 rgba(0,0,0,.35)` }}>{metin}</div>
        {s.son && <div lang="tr" style={{ position: 'absolute', left: 0, right: 0, top: ust + px * 1.05 + 4, textAlign: 'center', fontSize: sonPx, fontWeight: 900,
          color: v, opacity: kl(p * 1.6), WebkitTextStroke: '8px rgba(8,12,24,0.8)', paintOrder: 'stroke fill', lineHeight: 1.1 }}>{tr(s.son)}</div>}
        {s.yazi && <Etiket y={ust + px * 1.05 + (s.son ? sonPx * 1.1 + 70 : 60)} p={yay(lt, y0(s.kelime, 1.0))} v={v} px={Math.min(50, pxYazi(s.yazi))}>{tr(s.yazi)}</Etiket>}
      </>
    )
  } else if (s.tur === 'liste') {
    const m = (s.maddeler ?? []).slice(0, 3)
    const tz = listeZamanlari(s, a)
    icerik = (
      <>
        {s.yazi && <Etiket y={330} p={yay(lt, 0.1)} v={v} px={46} dolu>{tr(s.yazi)}</Etiket>}
        {m.map((x, j) => {
          const aktif = lt >= tz[j] && (j === m.length - 1 || lt < tz[j + 1])
          return (
            <Etiket key={j} y={(s.yazi ? 450 : 360) + j * 104} p={yay(lt, tz[j])} v={v} px={x.yazi.length > 18 ? 42 : 48} dolu={aktif}>
              <span style={{ color: aktif ? '#fff' : v, marginRight: 14 }}>{j + 1}.</span>{tr(x.yazi)}
            </Etiket>
          )
        })}
      </>
    )
  } else if (s.tur === 'karsi') {
    const sol = s.sol ?? { yazi: '' }, sag = s.sag ?? { yazi: '' }
    const pl = yay(lt, sol.kelime ? a(sol.kelime, 0.1) : 0.1), pr = yay(lt, sag.kelime ? a(sag.kelime, 1.6) : 1.6)
    const vy = nesneY('karsi')
    // etiket nesnenin altında ortalanır ama ekrandan ve ortadan taşmaz (tek satır; çok uzunsa iki satır)
    const yan = (yazi: string, sag: boolean) => {
      const L = Math.max(yazi.length, 4)
      const px = Math.max(34, Math.min(48, Math.floor(440 / (L * 0.66))))
      const w = Math.min(470, L * 0.66 * px + px * 1.24 + 8)
      const cx = Math.min(Math.max(540 - KARSI_DX, 34 + w / 2), 540 - 14 - w / 2)
      return { px, x: sag ? 1080 - cx : cx }
    }
    const ys = yan(sol.yazi, false), ya = yan(sag.yazi, true)
    icerik = (
      <>
        {sol.yazi && <Etiket y={ETIKET_Y - 10} x={ys.x} p={pl} v={v} px={ys.px} genis={480}>{tr(sol.yazi)}</Etiket>}
        {sag.yazi && <Etiket y={ETIKET_Y - 10} x={ya.x} p={pr} v={v} px={ya.px} genis={480}>{tr(sag.yazi)}</Etiket>}
        <div style={{ position: 'absolute', left: 540 - 62, top: vy - 62, width: 124, height: 124, borderRadius: 999, background: v, display: 'grid', placeItems: 'center',
          transform: `scale(${yay(lt, 0.4, true)})`, boxShadow: '0 0 0 8px rgba(255,255,255,.85), 0 14px 34px rgba(0,0,0,.5)' }}>
          <div lang="tr" style={{ color: '#fff', fontWeight: 900, fontSize: (s.yazi?.length ?? 2) > 3 ? 32 : 50, lineHeight: 1 }}>{s.yazi ? tr(s.yazi) : 'VS'}</div>
        </div>
      </>
    )
  } else if (s.tur === 'damga') {
    const p = yay(lt, damgaZamani(s, a), true)
    const px = (s.yazi?.length ?? 0) > 16 ? 56 : 70
    icerik = s.yazi ? (
      <div style={{ position: 'absolute', left: 0, right: 0, top: ETIKET_Y - px * 0.8, display: 'flex', justifyContent: 'center', opacity: kl(p * 2.5) }}>
        <div lang="tr" style={{ fontSize: px, fontWeight: 900, color: '#fff', lineHeight: 1.08, textAlign: 'center', maxWidth: 940,
          border: `${Math.round(px / 7)}px solid ${v}`, borderRadius: 16, padding: `${Math.round(px * 0.2)}px ${Math.round(px * 0.45)}px`,
          background: 'rgba(10,14,28,0.72)', transform: `rotate(-6deg) scale(${2 - Math.min(p, 1.15)})`,
          textShadow: `0 0 24px ${v}`, boxShadow: `0 0 0 4px rgba(255,255,255,.25), 0 14px 40px rgba(0,0,0,.55)` }}>{tr(s.yazi)}</div>
      </div>
    ) : null
  } else {
    // ikon / soru
    const yedek = s.tur === 'soru' ? 0.6 : 0.8
    icerik = s.yazi ? <Etiket y={ETIKET_Y} p={yay(lt, y0(s.kelime, yedek))} v={v} px={pxYazi(s.yazi)}>{tr(s.yazi)}</Etiket> : null
  }
  // kütüphanede 3D karşılığı olmayan ikon: kristalin üstünde 2B ikon kartı (yüzen etiket)
  const yedekKart = s.ikon && !nesneVar(s.ikon) && IKON[s.ikon] ? (
    <div style={{ position: 'absolute', left: 540 - 95, top: nesneY(s.tur) - 400, width: 190, height: 190, borderRadius: 44, background: '#fff',
      boxShadow: `0 0 0 7px ${v}, 0 18px 40px rgba(0,0,0,.45)`, display: 'grid', placeItems: 'center', transform: `scale(${yay(lt, 0.5)})` }}>
      <div style={{ width: 150, height: 150 }}>{React.createElement(IKON[s.ikon])}</div>
    </div>
  ) : null
  return <div style={{ position: 'absolute', inset: 0, opacity: o }}>{icerik}{yedekKart}</div>
}

export const Uretim3D: React.FC<Uretim3DProps> = (p) => {
  const frame = useCurrentFrame()
  const { fps, durationInFrames } = useVideoConfig()
  const t = frame / fps
  const tv = t - BAS
  // 2B kanal görseli yalnız renk + kelime ikonu ayarı için (belirme planı 2B ile aynı → ses efektleri de aynı)
  const g: KanalGorsel | undefined = React.useMemo(() => (p.hat && p.gorsel && GORSEL[p.gorsel] ? hatGorsel(GORSEL[p.gorsel], p.hat, p.soluk) : GORSEL[p.id]),
    [p.id, p.gorsel, p.hat, p.soluk])
  const v = g?.renk ?? '#22d3ee'
  const d = React.useMemo(() => dunyaSec(p), [p.id, p.kanal, p.gorsel, p.dunya])
  const tumHat: HatSahne[] = React.useMemo(() => (p.hat?.length ? p.hat : [{ tur: 'soru' }]), [p.hat])
  const baslar = React.useMemo(() => [-BAS, ...p.sahne].slice(0, tumHat.length), [p.sahne, tumHat.length])
  const hat = React.useMemo(() => tumHat.slice(0, baslar.length), [tumHat, baslar.length])   // zamanı olmayan sahne gösterilmez (2B'deki gibi)
  const an = (k: string, yedek: number, sonra: number) => {
    const kk = anahtar(k)
    const w = p.kelimeler.find((x) => x.s >= sonra && anahtar(x.w).startsWith(kk))
    return w ? w.s : yedek
  }
  const aI = (i: number) => (k: string, y = 1.2) => an(k, baslar[i] + y, baslar[i] - 0.3) - baslar[i]
  const z: Zaman = { tv, t, baslar, sure: p.sure, a: aI }
  const plan = React.useMemo(() => belirmePlani(p.kelimeler, p.sahne, g?.ikon), [p.kelimeler, p.sahne, g])

  // ── altyazı grupları (Uretim ile aynı kural) ──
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

  const kancaGiris = spring({ frame, fps, config: { damping: 11, stiffness: 160 } })
  const kp = p.kanca.length > 34 ? 58 : p.kanca.length > 24 ? 66 : 76
  const ol = t - (BAS + p.sure + 0.15)
  const kap = Math.max(0, Math.min(1, ol / 0.35))
  const tk = ol > 0.3 ? spring({ frame: Math.round((ol - 0.3) * fps), fps, config: { damping: 10, stiffness: 180 } }) : 0

  // sahne yazıları: etkin sahne + geçişte sönen önceki
  const ak = aktifSahne(baslar, tv, hat.length)
  const gecen = tv - baslar[ak]

  return (
    <AbsoluteFill style={{ background: '#000', fontFamily, overflow: 'hidden' }}>
      <AbsoluteFill style={{ filter: p.soluk ? 'saturate(0.62) brightness(0.96)' : undefined }}>
        <ThreeCanvas width={1080} height={1920} dpr={1} shadows="percentage" gl={{ antialias: true }}
          camera={{ fov: FOV, near: 0.05, far: 240, position: [0, 4, 12] }}>
          {kap < 0.999 ? <Sahne3D hat={hat} z={z} d={d} v={v} plan={ol < 0 ? plan : []} ikonY={ALT_Y + 225} /> : <color attach="background" args={['#000000']} />}
        </ThreeCanvas>
      </AbsoluteFill>
      {/* görüntü dokusu: hafif vinyet (Stil3D) */}
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 52%, rgba(0,0,0,0.42) 100%)' }} />

      <div style={{ position: 'absolute', inset: 0, opacity: 1 - kap }}>
        {ak > 0 && gecen < 0.3 && (
          <SahneYazisi s={hat[ak - 1]} lt={tv - baslar[ak - 1]} a={aI(ak - 1)} v={v} o={1 - gecen / 0.3} />
        )}
        <SahneYazisi s={hat[ak]} lt={gecen} a={aI(ak)} v={v} o={ak > 0 ? kl((gecen - 0.15) / 0.3) : 1} />
      </div>

      {/* altyazı */}
      {grup && ol < 0 && (
        <div lang="tr" style={{ position: 'absolute', left: 40, right: 40, top: ALT_Y - Math.round(PUNTO * 0.54),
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

      {/* kapanış: kanal adı + TAKİP ET */}
      {kap > 0 && (
        <>
          <AbsoluteFill style={{ background: `rgba(0,0,0,${0.94 * kap})` }} />
          <div lang="tr" style={{ position: 'absolute', left: 60, right: 60, top: 700, textAlign: 'center', color: '#fff', fontWeight: 900,
            fontSize: 92, lineHeight: 1.05, opacity: kap, transform: `translateY(${(1 - kap) * 40}px)` }}>{tr(p.kanal)}</div>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 980, display: 'flex', justifyContent: 'center' }}>
            <div style={{ background: v, color: '#fff', fontWeight: 900, fontSize: 72, padding: '26px 72px', borderRadius: 999,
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

      {/* sesler (Uretim ile birebir) */}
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
