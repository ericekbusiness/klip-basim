// 7 üretim kanalının örnek videosu — her kanal bir kompozisyon (id = kanal kimliği, ör. 06-bunu-biliyor-muydun).
// Metin/künye metin.json'dan, ses zamanları sec.py'nin yazdığı src/veri/hepsi.json'dan.
import React from 'react'
import { Composition } from 'remotion'
import { Uretim, UretimProps, BAS, SON } from './Uretim'
import hepsi from './veri/hepsi.json'
import metin from '../metin.json'
import { Stil3D, STIL_SURE } from './stil/Stil3D'
import { StilPiksel } from './stil/StilPiksel'
import { Uretim3D } from './Uretim3D'

type Veri = { sure: number; kelimeler: UretimProps['kelimeler']; sahne: number[] }
const H = hepsi as unknown as Record<string, Veri>
const ORNEK_HAT: UretimProps = {
  id: 'ornek-hat', kanal: 'Bunu Biliyor muydun?', kanca: 'HAT ÖRNEĞİ', kunye: 'Bunu Biliyor muydun?', muzik: '', sure: 6,
  kelimeler: [{ w: 'Örnek', s: 0.2, e: 0.7 }, { w: 'hat', s: 0.8, e: 1.2 }, { w: 'videosu.', s: 1.3, e: 2 }],
  sahne: [3], gorsel: '06-bunu-biliyor-muydun',
  hat: [{ tur: 'ikon', ikon: 'ampul', yazi: 'ÖRNEK' }, { tur: 'sayi', sayi: 3, son: 'kalp', yazi: 'ahtapot', ikon: 'kalp' }],
}

export const RemotionRoot: React.FC = () => (
  <>
    {/* 9 Ara: yeni animasyon stili örnekleri (ekip seçecek) */}
    <Composition id="Stil3D" component={Stil3D} width={1080} height={1920} fps={30} durationInFrames={STIL_SURE} />
    <Composition id="StilPiksel" component={StilPiksel} width={1080} height={1920} fps={30} durationInFrames={STIL_SURE} />
    {metin.kanallar.filter((k) => H[k.id]).map((k) => {
      const v = H[k.id]
      const props: UretimProps = { id: k.id, kanal: k.kanal, kanca: k.kanca, kunye: k.kunye, muzik: k.muzik,
        sure: v.sure, kelimeler: v.kelimeler, sahne: v.sahne }
      return (
        <Composition key={k.id} id={k.id} component={Uretim} width={1080} height={1920} fps={30}
          durationInFrames={Math.round((BAS + v.sure + SON) * 30)} defaultProps={props} />
      )
    })}
    {/* Üretim hattı: tek kompozisyon, her video --props ile (hat/bas.mjs). Süre props'tan. */}
    <Composition id="Hat" component={Uretim} width={1080} height={1920} fps={30} durationInFrames={300}
      defaultProps={ORNEK_HAT}
      calculateMetadata={({ props }) => ({ durationInFrames: Math.round((BAS + props.sure + SON) * 30) })} />
    {/* 10 Ara: aynı girdi, 3D Low-Poly çizim (src/uc). Basım: STIL=3d node hat/bas.mjs ya da uc-boyut-deneme.yml (parça parça). */}
    <Composition id="Uretim3D" component={Uretim3D} width={1080} height={1920} fps={30} durationInFrames={300}
      defaultProps={ORNEK_HAT}
      calculateMetadata={({ props }) => ({ durationInFrames: Math.round((BAS + props.sure + SON) * 30) })} />
  </>
)
