// Dikey viral klip kurgusu (1080x1920, 30 fps).
// Düzen: üstte siyah BAŞLIK BANDI (kanca tüm video boyunca; yüzleri kapatmaz) → yayıncı kamerası → oyun.
// Kamera yoksa: bulanık arka plan + ortada tam görüntü. Üstüne: kelime kelime altyazı, punch zoom/sarsıntı/flaş,
// efekt sesleri (kendi ürettiğimiz boom/whoosh), altta ilerleme çubuğu, künye.
// 28 Kas: ekip "emojiler çok kötü" → videoda emoji YOK (ne açılan emoji ne başlıkta/altyazıda emoji).
// 28 Kas akşam: "altyazı çok büyük, oyunu kaplıyor" + "evet geldim 5-6 sn sarı yanıyor" → altyazı küçük (62 px),
// kamera/oyun birleşim çizgisinde (oyunun ortası açık); konuşma durunca (DURAK sn) grup biter, bekleyen altyazı kalmaz.
import React from 'react'
import {
  AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, random, spring, staticFile,
  useCurrentFrame, useVideoConfig,
} from 'remotion'
import { loadFont } from '@remotion/google-fonts/Montserrat'

const { fontFamily } = loadFont('normal', { weights: ['800', '900'], subsets: ['latin', 'latin-ext'] })

export type Kelime = { w: string; s: number; e: number }
export type Vurgu = { sn: number; tur: 'zoom' | 'sarsinti' | 'yavas' }
export type Kutu = { x: number; y: number; w: number; h: number }
export type ViralKlipProps = {
  video: string          // public/ altında, ör. klipler/abc.mp4 (1920x1080, 30 fps)
  bas: number            // kaynakta başlangıç saniyesi
  sure: number           // klip süresi (sn) — kompozisyon süresi buradan
  kamera: Kutu | null    // kaynakta yayıncı kamerası (1920x1080 piksel)
  kelimeler: Kelime[]    // zamanlar klip başından (sn)
  kanca: string
  vurgular: Vurgu[]
  kunye: string
  // 29 Kas: altyazı kararı (işçi verir). karaoke = kelime kelime sarı; ifade = çeviri öbekleri, kelime vurgusu YOK
  // (çeviri sesle kelime kelime eşleşmez, sarı vurgu sesin önüne geçerdi); yok = altyazı hiç basılmaz.
  altyazi?: 'karaoke' | 'ifade' | 'yok'
}

const W = 1080, H = 1920, KW = 1920, KH = 1080
const BANT = 250                    // başlık bandı yüksekliği
const SARI = '#FFE500'
const ALTYAZI_PUNTO = 62
const SERIT = 140                   // kameralı düzende altyazı şeridi (yalnız altyazı varsa)
const DURAK = 0.45                  // kelimeler arası bu kadar sessizlik → yeni grup (eski grup ekranda beklemez)
const KALMA = 0.3                   // son kelimeden sonra grubun ekranda kalma payı
const tr = (s: string) => s.toLocaleUpperCase('tr-TR')
// Altyazıda nokta/virgül/üç nokta görünmez (soru/ünlem kalır: tepkiyi taşır)
const temiz = (s: string) => s.replace(/[.,;:…]+$/u, '').replace(/^[.,;:…]+/u, '')
// Emoji (ve ten rengi / birleştirici işaretleri) at: videoda emoji görünmez
const emojisiz = (s: string) =>
  s.replace(/[\p{Extended_Pictographic}\u{1F3FB}-\u{1F3FF}\u{FE0F}\u{200D}]/gu, '').replace(/\s+/g, ' ').trim()

// Kaynaktan bir dikdörtgeni hedef kutuya "cover" yerleştir
const Kesit: React.FC<{ src: string; bas: number; kesit: Kutu; hedef: Kutu; sessiz?: boolean; zoom?: number; dx?: number; dy?: number }> =
  ({ src, bas, kesit, hedef, sessiz, zoom = 1, dx = 0, dy = 0 }) => {
    const olcek = Math.max(hedef.w / kesit.w, hedef.h / kesit.h)
    return (
      <div style={{ position: 'absolute', left: hedef.x, top: hedef.y, width: hedef.w, height: hedef.h, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, transform: `translate(${dx}px, ${dy}px) scale(${zoom})`, transformOrigin: '50% 45%' }}>
          <OffthreadVideo src={staticFile(src)} startFrom={Math.round(bas * 30)} muted={sessiz}
            style={{
              position: 'absolute', width: KW * olcek, height: KH * olcek,
              left: -kesit.x * olcek + (hedef.w - kesit.w * olcek) / 2, top: -kesit.y * olcek + (hedef.h - kesit.h * olcek) / 2,
            }} />
        </div>
      </div>
    )
  }

// Vurgu zarfı: anında yakınlaş, kısa tut, yumuşak geri dön
const zarf = (t: number, v: number) => interpolate(t, [v - 0.02, v + 0.08, v + 0.75, v + 1.15], [0, 1, 1, 0],
  { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })

export const ViralKlip: React.FC<ViralKlipProps> = (p) => {
  const frame = useCurrentFrame()
  const { fps, durationInFrames } = useVideoConfig()
  const t = frame / fps

  // ── punch zoom + sarsıntı + flaş ──
  let zoom = 1, dx = 0, dy = 0, flas = 0
  for (const v of p.vurgular) {
    const z = zarf(t, v.sn)
    zoom += z * (v.tur === 'sarsinti' ? 0.16 : v.tur === 'yavas' ? 0.28 : 0.22)
    if (v.tur === 'sarsinti' && t >= v.sn && t < v.sn + 0.45) {
      const g = 1 - (t - v.sn) / 0.45
      dx += (random(`x${frame}`) - 0.5) * 34 * g
      dy += (random(`y${frame}`) - 0.5) * 34 * g
    }
    flas = Math.max(flas, interpolate(t, [v.sn, v.sn + 0.14], [0.4, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) * (t >= v.sn ? 1 : 0))
  }

  // ── düzen ──
  // 29 Kas, ekip: "altyazı olayın ortasında, çok bozuyor; gerekmeyen videoda koyma, ekranda boşluk varsa koy".
  // Altyazı asla görüntünün üstüne binmez: kameralı düzende kamera ile oyun arasına altyazıya ayrılmış siyah şerit açılır;
  // kamerasız düzende görüntünün altındaki bulanık bant kullanılır. Altyazı yoksa şerit de yok.
  const mod = p.altyazi ?? 'karaoke'
  const altyaziVar = mod !== 'yok' && p.kelimeler.length > 0
  let govde: React.ReactNode
  let altyaziY: number
  if (p.kamera) {
    const k = p.kamera
    const kamH = Math.min(700, Math.round((W * k.h) / k.w))
    const serit = altyaziVar ? SERIT : 0
    const oyunH = H - BANT - kamH - serit
    const og = Math.round((KH * W) / oyunH)                 // oyundan alınacak genişlik
    let ox = Math.round((KW - og) / 2)
    if (k.x + k.w > ox && k.x < ox + og) ox = k.x + k.w / 2 > KW / 2 ? Math.max(0, k.x - og) : Math.min(KW - og, k.x + k.w)
    govde = (
      <>
        <Kesit src={p.video} bas={p.bas} kesit={k} hedef={{ x: 0, y: BANT, w: W, h: kamH }} zoom={zoom} dx={dx} dy={dy} />
        <Kesit src={p.video} bas={p.bas} kesit={{ x: ox, y: 0, w: og, h: KH }} hedef={{ x: 0, y: BANT + kamH + serit, w: W, h: oyunH }}
          sessiz zoom={1 + (zoom - 1) * 0.35} dx={dx * 0.5} dy={dy * 0.5} />
        {serit > 0 && <div style={{ position: 'absolute', left: 0, top: BANT + kamH, width: W, height: serit, background: '#000' }} />}
        <div style={{ position: 'absolute', left: 0, top: BANT + kamH - 4, width: W, height: 8, background: SARI }} />
      </>
    )
    altyaziY = BANT + kamH + serit / 2   // altyazı şeridinin ortası: ne yüze ne oyuna biner
  } else {
    const fh = Math.round((W * 9) / 16)
    govde = (
      <>
        {/* küçük boyutta bulanıklaştırıp büyüt: aynı görünüm, sunucuda tam boy bulanıklıktan çok ucuz */}
        <div style={{ position: 'absolute', left: (W - W / 4) / 2, top: (H - H / 4) / 2, width: W / 4, height: H / 4,
          transform: 'scale(4.6)', filter: 'blur(9px) brightness(0.75) saturate(1.2)' }}>
          <Kesit src={p.video} bas={p.bas} kesit={{ x: 420, y: 0, w: 1080, h: 1080 }} hedef={{ x: 0, y: 0, w: W / 4, h: H / 4 }} sessiz />
        </div>
        <Kesit src={p.video} bas={p.bas} kesit={{ x: 0, y: 0, w: KW, h: KH }} hedef={{ x: 0, y: 560, w: W, h: fh }} zoom={zoom} dx={dx} dy={dy} />
      </>
    )
    altyaziY = 560 + fh + 90        // görüntünün altında, bulanık zeminde
  }

  // ── altyazı: en çok 3 kelime / 18 harf; duraklamada grup kapanır; etkin kelime sarı + büyür ──
  const [enCokKelime, enCokHarf] = mod === 'ifade' ? [5, 26] : [3, 18]
  const gruplar: Kelime[][] = []
  let cur: Kelime[] = []
  for (const w of (mod === 'yok' ? [] : p.kelimeler)) {
    const uz = cur.reduce((a, x) => a + x.w.length + 1, 0)
    const durak = cur.length > 0 && w.s - cur[cur.length - 1].e >= DURAK
    if (cur.length && (cur.length >= enCokKelime || uz + w.w.length > enCokHarf || durak)) { gruplar.push(cur); cur = [] }
    cur.push(w)
  }
  if (cur.length) gruplar.push(cur)
  const grupSonu = (i: number) =>
    Math.min(gruplar[i][gruplar[i].length - 1].e + KALMA, i + 1 < gruplar.length ? gruplar[i + 1][0].s : Infinity)
  let etkinGrup = -1
  for (let i = 0; i < gruplar.length; i++) {
    if (t >= gruplar[i][0].s && t < grupSonu(i)) etkinGrup = i
  }
  const g = etkinGrup >= 0 ? gruplar[etkinGrup] : null
  const gGiris = g ? spring({ frame: frame - Math.round(g[0].s * fps), fps, config: { damping: 12, stiffness: 220, mass: 0.6 } }) : 0

  // ── başlık bandı (kanca) ──
  const kancaGiris = spring({ frame, fps, config: { damping: 11, stiffness: 160 } })
  const kanca = emojisiz(p.kanca)
  const kancaUz = kanca.length
  const kancaPunto = kancaUz > 34 ? 58 : kancaUz > 24 ? 66 : 76

  return (
    <AbsoluteFill style={{ background: '#000', fontFamily }}>
      {govde}

      {/* başlık bandı */}
      <div style={{ position: 'absolute', left: 0, top: 0, width: W, height: BANT, background: '#000', display: 'flex',
        alignItems: 'center', justifyContent: 'center', padding: '0 46px', boxSizing: 'border-box' }}>
        <div lang="tr" style={{ color: '#fff', fontWeight: 900, fontSize: kancaPunto, lineHeight: 1.08, textAlign: 'center',
          transform: `scale(${0.6 + 0.4 * kancaGiris})`, letterSpacing: -0.5 }}>
          {tr(kanca)}
        </div>
      </div>

      {/* altyazı */}
      {g && (
        <div lang="tr" style={{ position: 'absolute', left: 40, right: 40, top: altyaziY - Math.round(ALTYAZI_PUNTO * 0.54),
          display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: 34, rowGap: 2,
          transform: `scale(${0.8 + 0.2 * gGiris})`, fontWeight: 900, fontSize: mod === 'ifade' ? 54 : ALTYAZI_PUNTO, lineHeight: 1.08 }}>
          {g.map((w, i) => {
            const etkin = mod === 'karaoke' && t >= w.s && t < (g[i + 1]?.s ?? grupSonu(etkinGrup))
            return (
              <span key={i} style={{ display: 'inline-block', color: etkin ? SARI : '#fff',
                transform: `scale(${etkin ? 1.08 : 1})`, WebkitTextStroke: '10px #000', paintOrder: 'stroke fill',
                textShadow: '0 5px 12px rgba(0,0,0,.55)' }}>{tr(temiz(emojisiz(w.w)))}</span>
            )
          })}
        </div>
      )}

      {/* flaş */}
      {flas > 0 && <AbsoluteFill style={{ background: '#fff', opacity: flas }} />}

      {/* künye + ilerleme */}
      <div style={{ position: 'absolute', right: 26, bottom: 44, color: 'rgba(255,255,255,.85)', fontWeight: 800, fontSize: 30,
        textShadow: '0 2px 6px rgba(0,0,0,.8)' }}>{p.kunye}</div>
      <div style={{ position: 'absolute', left: 0, bottom: 0, height: 12, width: `${(frame / durationInFrames) * 100}%`, background: SARI }} />

      {/* sesler */}
      <Sequence from={0} durationInFrames={20}><Audio src={staticFile('sfx/whoosh.wav')} volume={0.5} /></Sequence>
      {p.vurgular.map((v, i) => (
        <Sequence key={`v${i}`} from={Math.max(0, Math.round(v.sn * fps))} durationInFrames={30}>
          <Audio src={staticFile('sfx/boom.wav')} volume={v.tur === 'sarsinti' ? 0.75 : 0.55} />
        </Sequence>
      ))}
    </AbsoluteFill>
  )
}
