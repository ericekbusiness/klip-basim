// 3D önizleme kareleri: out/hat/<id>.props.json → her sahnenin ortasından (+ ilk geçiş, kelime nesnesi) birer JPEG.
// YALNIZ sunucuda (GitHub Actions; ekip PC'sinde basım yok). Önce: npx remotion bundle src/index.ts --out-dir out/paket
//   node hat/kareler3d.mjs [id,...]      → out/kareler3d/<id>-<kare>.jpg + süre ölçümü (kare başı sn)
import { openBrowser, renderStill, selectComposition } from '@remotion/renderer'
import { mkdirSync, readdirSync, readFileSync } from 'node:fs'

const PAKET = 'out/paket', BAS = 0.25, FPS = 30
const chromiumOptions = { gl: 'swangle' }
mkdirSync('out/kareler3d', { recursive: true })
const hepsi = readdirSync('out/hat').filter((f) => f.endsWith('.props.json')).map((f) => f.replace('.props.json', ''))
const sec = process.argv[2] ? process.argv[2].split(',') : hepsi
const tarayici = await openBrowser('chrome', { chromiumOptions })
let toplam = 0, adet = 0
for (const id of sec) {
  const inputProps = JSON.parse(readFileSync(`out/hat/${id}.props.json`, 'utf8'))
  const composition = await selectComposition({ serveUrl: PAKET, id: 'Uretim3D', inputProps, puppeteerInstance: tarayici, chromiumOptions })
  const baslar = [-BAS, ...inputProps.sahne].slice(0, Math.max(1, inputProps.hat?.length ?? 1))
  const zamanlar = baslar.map((b, i) => b + Math.min(2.2, ((baslar[i + 1] ?? inputProps.sure) - b) * 0.6))
  if (baslar.length > 1) zamanlar.push(baslar[1] - 0.05)          // sahne geçişinin ortası
  zamanlar.push(inputProps.sure * 0.5 + 0.7)
  const kareler = [...new Set(zamanlar.map((t) => Math.min(composition.durationInFrames - 1, Math.max(0, Math.round((t + BAS) * FPS)))))].sort((a, b) => a - b)
  for (const frame of kareler) {
    const t0 = Date.now()
    await renderStill({ composition, serveUrl: PAKET, output: `out/kareler3d/${id}-${String(frame).padStart(4, '0')}.jpg`, frame, inputProps,
      imageFormat: 'jpeg', jpegQuality: 84, puppeteerInstance: tarayici, chromiumOptions, overwrite: true })
    const sn = (Date.now() - t0) / 1000
    toplam += sn; adet++
    console.log(`${id} kare ${frame}: ${sn.toFixed(1)} sn`)
  }
}
await tarayici.close({ silent: true })
console.log(`✓ ${adet} kare · ortalama ${(toplam / Math.max(1, adet)).toFixed(1)} sn/kare (sayfa kurulumu dahil)`)
