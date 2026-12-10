# klip-basim

Kısa dikey videoların (1080×1920, 30 fps) [Remotion](https://www.remotion.dev) ile basıldığı depo.
Burada **yalnız basım kodu** var; senaryo, seslendirme ve yayın başka yerde yapılır.

| Yer | Ne |
|---|---|
| `src/` | Remotion kompozisyonları: `Hat` (2B çizim) ve `Uretim3D` (3D Low-Poly, three.js). İkisi aynı girdiyi alır. |
| `.github/workflows/bas.yml` | `is/**` dalına gelen işi basar ve sonucu `is-<ek>` sürümüne (release) koyar. |
| `basim/` | Plan (girdi doğrulama, parçalara bölme) ve bitirme (birleştirme, ses, boyut, kareler) betikleri. |
| `hat/kareler3d.mjs` | 3D önizleme kareleri (sessiz, tek tek). |
| `klip/`, `.github/workflows/klip.yml` | Viral kesit basımı (`ViralKlip`): iş kuyruğundan alır, basar, geri yükler. |

## Akış

1. Bir iş, `is/<ek>` dalı olarak gelir:
   - `is/is.json`: `{"surum": 1, "videolar": [{"id": "…", "stil": "2d" | "3d"}]}`
   - `is/hat/<id>.props.json`: kompozisyon girdisi (metin, kelime zamanları, sahneler)
   - `is/ses/<id>.flac`, `is/muzik/<id>.flac`: seslendirme ve müzik (kayıpsız)
2. **plan**: girdileri doğrular, FLAC'ı WAV'a çevirir.
3. **bas**: 3D video kare aralıklarına bölünür ve paralel basılır (GPU yok, `--gl=swangle`); sesi ayrı bir işte basılır. 2B video tek işte basılır.
4. **bitir**: parçalar kayıpsız birleşir, ses −14 LUFS'a getirilir, dosya en çok 12 MB olur, her videodan 4 kare alınır.
   Sonuç `is-<ek>` sürümüne yüklenir (`<id>.mp4`, `<id>-<p>.jpg`, `sonuc.json`). Bütün videolar basıldıysa dal silinir.
   3 günden eski sürümler ve dallar kendiliğinden silinir.

`bas.yml` gizli anahtar kullanmaz: yalnız kendi `GITHUB_TOKEN`'ını kullanır (`contents: write` yalnız bitirme işinde).
`klip.yml` tek bir dar anahtar kullanır (`KF_BASIM_ANAHTARI`): yalnız iş kuyruğunun `/api/basim/*` uçlarına erişir; girdi ve çıktı imzalı, süreli bağlantılarla taşınır.

## Künye

- Müzik: Kevin MacLeod ([incompetech.com](https://incompetech.com)), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). İşle birlikte gelir, depoda tutulmaz.
- ekipkt sesleri (`public/sfx`): ffmpeg ile sentezlendi.
- Görseller (`public/gorsel`): NASA/JPL-Caltech (PIA14113, PIA21740), kamu malı.
- Yazı tipi: Montserrat ([SIL Open Font License](https://openfontlicense.org)), `@remotion/google-fonts` ile.
- Remotion'un kendi lisansı vardır: <https://www.remotion.dev/license>
