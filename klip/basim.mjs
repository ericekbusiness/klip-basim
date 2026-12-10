// Basım makinesi (GitHub Actions): panelden iş al → girdiyi indir → Remotion ile bas → kapak resmi → depoya PUT → "bitti".
// Depo anahtarı YOK: panel imzalı bağlantı verir. Tek gizli değer KF_BASIM_ANAHTARI (yalnız /api/basim/*).
// Kullanım: node basim.mjs   (ortam: KF_PANEL, KF_BASIM_ANAHTARI, isteğe bağlı KF_SURE_DK, KF_EN_COK)
import { execFileSync } from 'node:child_process'
import { mkdirSync, writeFileSync, readFileSync, rmSync, statSync } from 'node:fs'
import { join } from 'node:path'

const PANEL = (process.env.KF_PANEL || 'https://viral-kesit.pages.dev').replace(/\/$/, '')
const ANAHTAR = process.env.KF_BASIM_ANAHTARI || ''
const BITIS = Date.now() + Number(process.env.KF_SURE_DK || 45) * 60_000
const EN_COK = Number(process.env.KF_EN_COK || 12)
// KF_KOK / KF_GIRIS: açık basım deposunda (10 Ara) kod klip/ altında, Remotion kökü (public/sfx, package.json) depo kökü
const KOK = process.env.KF_KOK || new URL('.', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')
const GIRIS = process.env.KF_GIRIS || 'src/index.ts'

if (ANAHTAR.length < 32) { console.error('KF_BASIM_ANAHTARI yok'); process.exit(1) }

async function panel(yol, govde) {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(`${PANEL}/api/basim/${yol}`, {
        method: 'POST', body: JSON.stringify(govde || {}),
        headers: { Authorization: `Bearer ${ANAHTAR}`, 'Content-Type': 'application/json', 'User-Agent': 'klip-basim/1' },
      })
      const v = await r.json().catch(() => ({}))
      if (r.ok) return v
      if (r.status < 500 && r.status !== 429) throw new Error(`panel ${r.status}: ${v.hata || ''}`)
    } catch (e) { if (i === 2 || /panel 4/.test(e.message)) throw e }
    await new Promise(z => setTimeout(z, 3000 * (i + 1)))
  }
}

async function indir(url, hedef) {
  const r = await fetch(url)
  if (!r.ok) throw new Error(`girdi indirilemedi: http ${r.status}`)
  writeFileSync(hedef, Buffer.from(await r.arrayBuffer()))
}

async function yukle(url, dosya, tur) {
  const r = await fetch(url, { method: 'PUT', body: readFileSync(dosya), headers: { 'Content-Type': tur } })
  if (!r.ok) throw new Error(`depoya yüklenemedi (${tur}): http ${r.status} ${(await r.text()).slice(0, 120)}`)
}

const remotion = (...arg) => execFileSync('npx', ['remotion', ...arg], { cwd: KOK, stdio: 'inherit', timeout: 30 * 60_000 })

async function bas(is_) {
  const id = is_.klip_id
  const gec = join(KOK, 'out', String(id))
  rmSync(gec, { recursive: true, force: true })
  mkdirSync(gec, { recursive: true })
  mkdirSync(join(KOK, 'public', 'klipler'), { recursive: true })
  const girdi = join(KOK, 'public', 'klipler', `${id}.mp4`)
  try {
    await indir(is_.girdi_url, girdi)
    // bas = videonun kesit DOSYASI içinde başladığı sn (işçi kesiti önde payla keser, 28 Kas). ESKİDEN burada 0'a
    // eziliyordu → video 2-3 sn erken başladı, ses altyazının 3 sn arkasında kaldı (29 Kas, klip 19). Ezme.
    const bas = Number(is_.props?.bas)
    if (!Number.isFinite(bas) || bas < 0) throw new Error(`props.bas geçersiz: ${is_.props?.bas}`)
    const props = { ...is_.props, video: `klipler/${id}.mp4`, bas }
    const propsYol = join(gec, 'props.json')
    writeFileSync(propsYol, JSON.stringify(props))
    const video = join(gec, 'klip.mp4'), resim = join(gec, 'resim.jpg')
    const t = Date.now()
    remotion('render', GIRIS, 'ViralKlip', video, `--props=${propsYol}`, '--crf=18', '--x264-preset=veryfast', '--log=error')
    remotion('still', GIRIS, 'ViralKlip', resim, `--props=${propsYol}`, '--frame=30', '--scale=0.5', '--image-format=jpeg', '--log=error')
    if (statSync(video).size < 100_000) throw new Error('çıktı video çok küçük')
    await yukle(is_.cikti.video.url, video, 'video/mp4')
    await yukle(is_.cikti.resim.url, resim, 'image/jpeg')
    const v = await panel('bitti', { klip_id: id, tamam: true })
    console.log(`[basim] ${id} → ${v.durum} (${props.sure} sn klip, basım ${Math.round((Date.now() - t) / 1000)} sn)`)
  } finally {
    rmSync(girdi, { force: true })
    rmSync(gec, { recursive: true, force: true })
  }
}

let basilan = 0, hatali = 0
while (Date.now() < BITIS - 6 * 60_000 && basilan + hatali < EN_COK) {
  const { is: is_ } = await panel('al')
  if (!is_) break
  try {
    await bas(is_)
    basilan++
  } catch (e) {
    hatali++
    const neden = String(e && e.message || e).replace(/\s+/g, ' ').slice(0, 280)
    console.error(`[basim] ${is_.klip_id} HATA: ${neden}`)
    try { await panel('bitti', { klip_id: is_.klip_id, tamam: false, hata: neden }) } catch (e2) { console.error('bitti bildirilemedi:', e2.message) }
  }
}
console.log(`[basim] bitti: ${basilan} basıldı, ${hatali} hata`)
if (hatali && !basilan) process.exit(1)
