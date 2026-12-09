// Üretim HATTI (4 Ara 2026): günlük videoların sahneleri VERİDEN çizilir.
// Örnek videolarda her sahne elle çizildi (gorseller.tsx › parcalar). Günde 2 video × kanal için bu mümkün değil:
// senaryo yazarı (hat/senaryo.py, Gemini) sahneyi şablon + ikon + kısa yazı olarak verir, burada çizilir.
// Zemin (arka), üst katman (ust), renk ve altyazı yeri kanalın örnek çiziminden gelir: kanalın görsel kimliği aynı kalır.
// Kurallar: videoda emoji YOK; ikonlar src/ikon (kodla çizildi); yazılar kısa (≤ 26 harf); içerik 300-1300 px bandında.
import React from 'react'
import { IKON } from './ikon'
import { A, Ctx, Damga, Hap, KanalGorsel, Orta, Parca, kl, pop, say, tr, yz } from './gorseller'

export type HatMadde = { yazi: string; kelime?: string; ikon?: string }
export type HatSahne = {
  tur: 'ikon' | 'sayi' | 'liste' | 'karsi' | 'damga' | 'soru'
  anahtar?: string          // sahnenin başladığı kelime (hat/ses.py zamanını bulur; çizimde kullanılmaz)
  ikon?: string
  yazi?: string
  kelime?: string           // yazının belireceği kelime
  sayi?: number; on?: string; son?: string
  maddeler?: HatMadde[]
  sol?: HatMadde; sag?: HatMadde
}

const pxYazi = (s: string) => (s.length > 22 ? 46 : s.length > 15 ? 54 : 62)

// Beyaz kart + kanal renginde halka içinde büyük ikon. Yavaş yüzer; korku kanalında soluk.
const IkonKart: React.FC<{ ad?: string; boy: number; renk: string; t: number; soluk?: boolean; n?: number }> =
  ({ ad, boy, renk, t, soluk, n = 0 }) => {
    const C = (ad && IKON[ad]) || null
    return (
      <div style={{ width: boy, height: boy, borderRadius: boy * 0.22, background: soluk ? '#d9dde6' : '#fff',
        boxShadow: `0 0 0 ${Math.round(boy * 0.035)}px ${renk}, 0 0 ${Math.round(boy * 0.3)}px ${Math.round(boy * 0.05)}px ${renk}55, 0 30px 70px rgba(0,0,0,.45)`,
        display: 'grid', placeItems: 'center', transform: `rotate(${Math.sin(t * 1.3 + n) * 3}deg) translateY(${Math.sin(t * 1.9 + n) * 8}px)`,
        filter: soluk ? 'saturate(.55) brightness(.9)' : undefined }}>
        {C ? <div style={{ width: boy * 0.78, height: boy * 0.78 }}><C /></div>
          : <div style={yz(boy * 0.62, renk)}>?</div>}
      </div>
    )
  }

function sahneCiz(s: HatSahne, renk: string, soluk: boolean): Parca {
  const y0 = (k: string | undefined, a: A, yedek: number) => (k ? a(k, yedek) : yedek)
  switch (s.tur) {
    case 'sayi':
      return (lt, c, a) => {
        const d = 0.15
        const n = say(lt, d, Math.abs(s.sayi ?? 0), 1.1)
        const p = pop(lt, d, true)
        // 4 Ara: "1.500 MİLYON" 250 px'te ekrandan taştı → hane sayısına göre küçült (son değerin uzunluğu sabit kalsın diye)
        const L = Math.abs(s.sayi ?? 0).toLocaleString('tr-TR').length + (s.on?.length ?? 0) + ((s.sayi ?? 0) < 0 ? 1 : 0)
        const px = L <= 3 ? 250 : L === 4 ? 205 : L === 5 ? 170 : L === 6 ? 145 : 120
        const sonPx = Math.min(110, Math.round(px * 0.44))
        return (
          <>
            {s.ikon && <Orta y={310} p={pop(lt, 0)}><IkonKart ad={s.ikon} boy={250} renk={renk} t={c.t} soluk={soluk} /></Orta>}
            <Orta y={s.ikon ? 600 : 470} p={p}>
              <div lang="tr" style={yz(px, '#fff', { textShadow: `0 0 50px ${renk}, 0 12px 0 rgba(0,0,0,.35)`, whiteSpace: 'nowrap' })}>
                {s.on ? tr(s.on) : ''}{(s.sayi ?? 0) < 0 ? '-' : ''}{n.toLocaleString('tr-TR')}
                {s.son ? <span style={{ fontSize: sonPx, marginLeft: 18 }}>{tr(s.son)}</span> : null}
              </div>
            </Orta>
            {s.yazi && <Hap y={s.ikon ? 960 : 860} p={pop(lt, y0(s.kelime, a, 1.0))} bg={renk} px={pxYazi(s.yazi)}>{tr(s.yazi)}</Hap>}
          </>
        )
      }
    case 'liste':
      return (lt, c, a) => {
        const m = (s.maddeler ?? []).slice(0, 3)
        return (
          <>
            {s.yazi && <Hap y={300} p={pop(lt, 0)} bg="rgba(0,0,0,.55)" px={44}>{tr(s.yazi)}</Hap>}
            {m.map((x, i) => {
              const p = pop(lt, y0(x.kelime, a, 0.3 + i * 1.6))
              const top = (s.yazi ? 430 : 360) + i * 260
              return (
                <div key={i} style={{ position: 'absolute', left: 70, right: 70, top, height: 220, display: 'flex', alignItems: 'center', gap: 34,
                  opacity: kl(p * 1.6), transform: `translateX(${(1 - Math.min(p, 1)) * -120}px)` }}>
                  <div style={{ flex: '0 0 auto' }}><IkonKart ad={x.ikon} boy={190} renk={renk} t={c.t} soluk={soluk} n={i} /></div>
                  <div lang="tr" style={{ ...yz(x.yazi.length > 18 ? 52 : 62, '#fff', { textAlign: 'left', textShadow: '0 6px 18px rgba(0,0,0,.6)' }) }}>
                    <span style={{ color: renk, WebkitTextStroke: '0px', marginRight: 14 }}>{i + 1}.</span>{tr(x.yazi)}
                  </div>
                </div>
              )
            })}
          </>
        )
      }
    case 'karsi':
      return (lt, c, a) => {
        const sol = s.sol ?? { yazi: '' }, sag = s.sag ?? { yazi: '' }
        const pl = pop(lt, y0(sol.kelime, a, 0.1)), pr = pop(lt, y0(sag.kelime, a, 1.6))
        const kart = (x: HatMadde, p: number, sol_mu: boolean, n: number) => (
          <div style={{ position: 'absolute', top: 380, [sol_mu ? 'left' : 'right']: 60, width: 420, display: 'flex', flexDirection: 'column',
            alignItems: 'center', gap: 40, opacity: kl(p * 1.6), transform: `scale(${0.6 + 0.4 * Math.min(p, 1.1)})` } as React.CSSProperties}>
            <IkonKart ad={x.ikon} boy={300} renk={renk} t={c.t} soluk={soluk} n={n} />
            <div lang="tr" style={yz(x.yazi.length > 14 ? 48 : 58, '#fff', { textShadow: '0 6px 18px rgba(0,0,0,.6)' })}>{tr(x.yazi)}</div>
          </div>
        )
        return (
          <>
            {kart(sol, pl, true, 0)}
            {kart(sag, pr, false, 2)}
            <div style={{ position: 'absolute', left: 540 - 70, top: 460, width: 140, height: 140, borderRadius: 999, background: renk,
              display: 'grid', placeItems: 'center', transform: `scale(${pop(lt, 0.4)})`, boxShadow: '0 12px 30px rgba(0,0,0,.45)' }}>
              <div style={yz(50)}>{s.yazi ? tr(s.yazi) : 'VS'}</div>
            </div>
          </>
        )
      }
    case 'damga':
      return (lt, c, a) => (
        <>
          {s.ikon && <Orta y={340} p={pop(lt, 0.05)}><IkonKart ad={s.ikon} boy={420} renk={renk} t={c.t} soluk={soluk} /></Orta>}
          {s.yazi && <Damga y={s.ikon ? 880 : 640} p={pop(lt, y0(s.kelime, a, 0.7), true)} renk={soluk ? '#ef4444' : renk} px={s.yazi.length > 16 ? 56 : 70}>{tr(s.yazi)}</Damga>}
        </>
      )
    case 'soru':
      return (lt, c, a) => (
        <>
          <Orta y={380} p={pop(lt, 0.05, true)}>
            <div style={{ width: 400, height: 400, borderRadius: 999, background: 'radial-gradient(circle at 35% 30%,#fff,#e2e8f0 70%,#cbd5e1)',
              display: 'grid', placeItems: 'center', transform: `rotate(${Math.sin(c.t * 2) * 4}deg)`,
              boxShadow: `0 0 0 16px ${renk}66, 0 0 110px 26px ${renk}77, 0 30px 80px rgba(0,0,0,.4)` }}>
              {s.ikon && IKON[s.ikon] ? <div style={{ width: 290, height: 290 }}>{React.createElement(IKON[s.ikon])}</div>
                : <div style={yz(290, renk)}>?</div>}
            </div>
          </Orta>
          {s.yazi && <Hap y={890} p={pop(lt, y0(s.kelime, a, 0.6))} bg={renk} px={pxYazi(s.yazi)}>{tr(s.yazi)}</Hap>}
        </>
      )
    case 'ikon':
    default:
      return (lt, c, a) => (
        <>
          <Orta y={330} p={pop(lt, 0.05, true)}><IkonKart ad={s.ikon} boy={480} renk={renk} t={c.t} soluk={soluk} /></Orta>
          {s.yazi && <Hap y={930} p={pop(lt, y0(s.kelime, a, 0.8))} bg={renk} px={pxYazi(s.yazi)}>{tr(s.yazi)}</Hap>}
        </>
      )
  }
}

// Kanalın örnek çiziminden (zemin, üst katman, renk, altyazı yeri) + veriden sahneler → KanalGorsel
export function hatGorsel(taban: KanalGorsel, sahneler: HatSahne[], soluk = false): KanalGorsel {
  const kullanilan = new Set<string>()
  for (const s of sahneler) {
    if (s.ikon) kullanilan.add(s.ikon)
    for (const m of [...(s.maddeler ?? []), s.sol, s.sag]) if (m?.ikon) kullanilan.add(m.ikon)
  }
  return {
    ...taban,
    parcalar: sahneler.map((s) => sahneCiz(s, taban.renk, soluk)),
    // sahnede zaten büyük çizilen ikon, kelimede ikinci kez belirmesin
    ikon: { ...(taban.ikon ?? {}), yok: [...(taban.ikon?.yok ?? []), ...kullanilan] },
  }
}

export const HAT_IKONLARI = Object.keys(IKON)
export type { Ctx }
