// Kelimede beliren görsel (ekip, 3 Ara): anlatıcı "telefon" dediği anda küçük bir telefon kartı çıkar, 1,5-2 sn sonra kaybolur.
// Ekranı kaplamaz: altyazının altındaki boşlukta, beyaz kart + kanal renginde halka. "Gerektiğinde" kuralı:
//   - yalnız sözlükteki kelimeler; iki belirme arasında en az ARA sn boşluk; aynı ikon bir videoda bir kez çıkar;
//   - sahne tam o kelimede değişiyorsa çıkmaz (ana çizim zaten onu gösteriyordur);
//   - kanal ayarıyla kapatılır ya da ikon dışlanır/eklenir (gorseller.tsx → ikon: {kapali, yok, ek, y}).
// İkonlar cizim-*.tsx'te kodla çizildi (telif yok, emoji yok). Katalog: node ikon_katalog.mjs <png>.
import React from 'react'
import { spring } from 'remotion'
import { IKON_A } from './cizim-a'
import { IKON_B } from './cizim-b'
import { IKON_C } from './cizim-c'
import { IKON_D } from './cizim-d'

export const IKON: Record<string, React.FC> = { ...IKON_A, ...IKON_B, ...IKON_C, ...IKON_D }

export type IkonAyar = { kapali?: boolean; yok?: string[]; ek?: Record<string, string>; y?: number }
export type Belirme = { ikon: string; s: number; e: number; n: number }
type Kel = { w: string; s: number; e: number }

const ARA = 1.2          // bir belirme bittikten sonra yenisi için en az bu kadar bekle
const TEKRAR = Infinity  // aynı ikon bir videoda bir kez ("gerektiğinde")
const SAHNE_PAYI = 0.45  // sahne değişimine bu kadar yakın kelimede çıkma

// [ikon, kökler (başı eşleşir), tam biçimler (birebir)]. Kısa ya da çok anlamlı kelimeler YALNIZ tam listede
// (hafıza: kisa-anahtar-kelime-tam-kelime — " ban" → "bana" tuzağı). Şapka (â î û) iki tarafta da düşürülür.
const SOZLUK: [string, string[], string[]][] = [
  ['telefon', ['telefon'], []],
  ['mesaj', ['mesaj', 'sms'], []],
  ['bilgisayar', ['bilgisayar', 'laptop'], []],
  ['robot', ['robot', 'yapayzeka'], []],
  ['internet', ['internet', 'wifi'], []],
  ['kamera', ['kamera', 'fotograf', 'fotoğraf'], []],
  ['mikrofon', ['mikrofon', 'podcast'], []],
  ['oyun-kolu', ['konsol'], ['oyun', 'oyunu', 'oyunda', 'oyunlar', 'oyunları']],
  ['saat', ['dakika'], ['saat', 'saatte', 'saati', 'saatlerce', 'saatler']],
  ['takvim', ['takvim'], []],
  ['ampul', ['ampul', 'fikir', 'fikr', 'icat', 'icad'], []],
  ['kilit', ['kilit', 'kilid', 'şifre'], []],
  ['anahtar', ['anahtar'], []],
  ['zarf', ['zarf', 'mektup', 'eposta'], ['posta', 'postası']],
  ['kitap', ['kitap', 'kitab'], ['roman', 'romanı', 'romanda']],
  ['ev', [], ['ev', 'evi', 'evin', 'evde', 'evden', 'eve', 'evine', 'evinde', 'evinden', 'evimiz', 'evler', 'evlerde']],
  ['araba', ['araba', 'otomobil'], []],
  ['ucak', ['uçak', 'uçağ'], []],
  ['gemi', [], ['gemi', 'gemiyi', 'gemide', 'gemiden', 'gemiler', 'gemisi']],
  ['harita', ['harita'], []],
  ['para', ['milyon', 'milyar'], ['para', 'parayı', 'parası', 'parasını', 'paranın', 'paraya', 'parada', 'paradan', 'paralar', 'paraları', 'parasız', 'parasıyla', 'paranı']],
  ['altin', [], ['altın', 'altını', 'altınlar', 'altınları', 'altınla']],
  ['cuzdan', ['cüzdan'], []],
  ['kredi-karti', ['kredi'], []],
  ['grafik-yukari', ['yüksel', 'rekor'], ['arttı', 'büyüdü']],
  ['grafik-asagi', ['iflas', 'zarar'], ['battı']],
  ['hediye', ['hediye'], []],
  ['kupa', ['kupa', 'şampiyon', 'ödül'], []],
  ['tac', ['padişah', 'sultan', 'kral'], ['taç', 'tacı']],
  ['kalp', ['kalp', 'kalb', 'sevgi', 'aşık'], ['aşk', 'aşkı']],
  ['gozyasi', ['ağla', 'gözyaş'], []],
  ['beyin', ['beyin', 'beyn', 'hafıza'], []],
  ['goz', [], ['göz', 'gözü', 'gözler', 'gözleri', 'gözünü', 'gözlerini', 'gözüyle']],
  ['uyari', ['tehlike', 'uyarı'], []],
  ['ates', ['yangın', 'alev'], ['ateş', 'ateşi', 'ateşe', 'ateşte', 'yandı']],
  ['bomba', ['bomba', 'patla'], []],
  ['kahve', ['kahve'], ['kafe', 'kafede', 'kafeye', 'kafeden']],
  ['cay', [], ['çay', 'çayı', 'çayını', 'çaydan', 'çaya', 'çayla']],
  ['ekmek', ['ekmek', 'ekmeğ', 'fırın'], []],
  ['tencere', ['tencere'], ['yemek', 'yemeği', 'yemekte']],
  ['roket', ['roket', 'fırlat'], []],
  ['gezegen', ['gezegen', 'satürn', 'jüpiter'], []],
  ['dunya', [], ['dünya', 'dünyanın', 'dünyada', 'dünyaya', 'dünyayı', 'dünyadaki']],
  ['yildiz', ['yıldız'], []],
  ['uydu', ['voyager'], ['uydu', 'uyduyu', 'uydular', 'uydusu', 'sondası', 'sondayı']],
  ['teleskop', ['teleskop'], []],
  ['dna', ['dna'], []],
  ['mikroskop', ['mikroskop', 'bakteri'], []],
  ['virus', ['virüs', 'mikrop', 'salgın'], []],
  ['ay', ['dolunay', 'hilal'], []],
  ['buz', ['buzul', 'buzdağ'], ['buz', 'buzu', 'buzda']],
  ['piramit', ['piramit', 'firavun'], []],
  ['kilic', ['kılıç', 'savaş'], ['ordu', 'orduyu', 'ordusu', 'ordular']],
  ['kale', [], ['kale', 'kaleyi', 'kalesi', 'kalede', 'kaleden', 'kaleye', 'kaleler']],
  ['mum', ['kandil'], ['mum', 'mumu', 'mumlar', 'mumları', 'mumun']],
  ['kurukafa', ['ölüm', 'öldü', 'kafatas'], []],
  ['hayalet', ['hayalet'], ['ruh', 'ruhu', 'ruhlar', 'cin', 'cinler']],
  ['kar-tanesi', [], ['kar', 'karda', 'karlı', 'kış', 'kışın', 'kışa']],
  ['simsek', ['şimşek', 'fırtına', 'yıldırım'], []],
  ['agac', ['ağaç', 'ağac', 'orman'], []],
  ['dag', [], ['dağ', 'dağı', 'dağın', 'dağda', 'dağlar', 'dağlara', 'dağdan']],
  ['su-damlasi', [], ['su', 'suyu', 'suda', 'sudan', 'suya', 'suyun']],
  ['futbol-topu', ['futbol'], ['top', 'topu', 'topa', 'topun']],
  ['duduk', ['düdük', 'hakem'], []],
  ['stadyum', ['stadyum', 'stadı', 'tribün', 'taraftar'], []],
  ['kirmizi-kart', ['kırmızıkart'], []],
  ['gol-agi', [], ['gol', 'golü', 'goller', 'golleri', 'golle']],
  ['madalya', ['madalya'], []],
]

export const sade = (w: string) =>
  w.toLocaleLowerCase('tr-TR').replace(/â/g, 'a').replace(/î/g, 'i').replace(/û/g, 'u').replace(/[^\p{L}\p{N}]+/gu, '')

const KOK: [string, string][] = []
const TAM = new Map<string, string>()
for (const [ikon, kokler, tamlar] of SOZLUK) {
  for (const k of kokler) KOK.push([sade(k), ikon])
  for (const t of tamlar) TAM.set(sade(t), ikon)
}
KOK.sort((a, b) => b[0].length - a[0].length)   // uzun kök önce ("yapayzeka" "yapay"dan önce)

// i. kelimede eşleşme: tek kelime ya da iki kelimelik öbek ("yapay zekâ", "kırmızı kart") → {ikon, j = son kelime}
function esle(kel: Kel[], i: number, ek: Record<string, string>): { ikon: string; j: number } | null {
  const a = sade(kel[i].w), b = i + 1 < kel.length ? a + sade(kel[i + 1].w) : ''
  for (const [k, ikon] of Object.entries(ek)) {
    const kk = sade(k)
    if (b && b.startsWith(kk) && kk.length > a.length) return { ikon, j: i + 1 }
    if (a.startsWith(kk)) return { ikon, j: i }
  }
  if (TAM.has(a)) return { ikon: TAM.get(a)!, j: i }
  for (const [k, ikon] of KOK) {
    if (k.length > a.length && b.startsWith(k)) return { ikon, j: i + 1 }
    if (a.startsWith(k)) return { ikon, j: i }
  }
  return null
}

export function belirmePlani(kel: Kel[], sahne: number[], ayar?: IkonAyar): Belirme[] {
  if (ayar?.kapali) return []
  const yok = new Set(ayar?.yok ?? [])
  const plan: Belirme[] = []
  let sonBitis = -Infinity
  const son: Record<string, number> = {}
  for (let i = 0; i < kel.length; i++) {
    const m = esle(kel, i, ayar?.ek ?? {})
    if (!m || !IKON[m.ikon] || yok.has(m.ikon)) continue
    const s = kel[i].s
    if (s - sonBitis < ARA) continue
    if (sahne.some((x) => Math.abs(x - s) < SAHNE_PAYI)) continue
    if (son[m.ikon] !== undefined && s - son[m.ikon] < TEKRAR) continue
    const e = Math.min(Math.max(kel[m.j].e + 0.9, s + 1.5), s + 2.2)
    plan.push({ ikon: m.ikon, s: Math.max(0, s - 0.08), e, n: plan.length })
    sonBitis = e
    son[m.ikon] = s
    i = m.j
  }
  return plan
}

// Ekrandaki kart: yaylı giriş (hafif taşma), küçük eğim + yüzme, açılışta ışın patlaması, çıkışta küçülüp söner.
export const Belirmeler: React.FC<{ plan: Belirme[]; tv: number; frame: number; fps: number; bas: number; renk: string; y: number }> =
  ({ plan, tv, frame, fps, bas, renk, y }) => (
    <>
      {plan.filter((b) => tv >= b.s && tv < b.e + 0.25).map((b) => {
        const giris = spring({ frame: frame - Math.round((b.s + bas) * fps), fps, config: { damping: 10, stiffness: 230, mass: 0.7 } })
        const cikis = Math.min(1, Math.max(0, (tv - b.e) / 0.22))
        const yas = tv - b.s
        const olcek = giris * (1 - 0.35 * cikis)
        const egim = (b.n % 2 ? 5 : -5) + Math.sin(yas * 3.2) * 1.6
        const yuz = Math.sin(yas * 2.4) * 7
        const isin = Math.min(1, yas / 0.4)
        const C = IKON[b.ikon]
        return (
          <div key={b.n} style={{ position: 'absolute', left: 540 - 140, top: y - 140 + yuz, width: 280, height: 280,
            transform: `scale(${olcek}) rotate(${egim}deg)`, opacity: 1 - cikis }}>
            {isin < 1 && [0, 1, 2, 3, 4, 5, 6, 7].map((k) => (
              <div key={k} style={{ position: 'absolute', left: 136, top: 140 - 4, width: 44, height: 8, borderRadius: 4, background: '#fff',
                opacity: 0.85 * (1 - isin), transformOrigin: '4px 4px',
                transform: `rotate(${k * 45 + 22}deg) translateX(${140 + 66 * isin}px)` }} />
            ))}
            <div style={{ position: 'absolute', inset: 0, borderRadius: 60, background: '#fff', boxShadow: `0 0 0 9px ${renk}, 0 22px 48px rgba(0,0,0,.5)`,
              display: 'grid', placeItems: 'center' }}>
              <div style={{ width: 216, height: 216 }}><C /></div>
            </div>
          </div>
        )
      })}
    </>
  )
