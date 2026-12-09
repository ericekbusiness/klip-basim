"""klip-basim · 1) plan: is/is.json → doğrulanmış video listesi + basım matrisi + girdiler (flac → wav).

  python3 basim/plan.py <girdi klasörü>        (GitHub Actions, "is/<ek>" dalında)

Dalda beklenen:
  is/is.json                {"surum": 1, "videolar": [{"id": "06-261210-1", "stil": "3d"}, ...]}
  is/hat/<id>.props.json    Remotion girdisi ("Hat" ve "Uretim3D" aynı props'u alır)
  is/ses/<id>.flac          seslendirme (kayıpsız)
  is/muzik/<id>.flac        o videoya kesilmiş müzik (kayıpsız)

Çıktı:
  <girdi>/out/hat/<id>.props.json · <girdi>/public/ses/<id>.wav · <girdi>/public/muzik/<id>.wav
  GITHUB_OUTPUT: ek (dal soneki), isler (basım matrisi), videolar (birleştirme listesi)
3D video ~1 sn/kare basılır: PARCA_KARE karelik parçalara bölünür (+ ayrı bir ses işi); 2B tek iş.
"""
import json
import math
import os
import re
import subprocess
import sys
from pathlib import Path

KIMLIK = re.compile(r"^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$")
FPS = 30
PARCA_KARE = int(os.environ.get("PARCA_KARE") or 200)
EN_COK_PARCA = 10
EN_COK_VIDEO = 20          # 20 × (10 parça + ses) = 220 ≤ 256 (GitHub matris sınırı)


def sabit(ad):
    m = re.search(rf"export const {ad}\s*=\s*([\d.]+)", Path("src/Uretim.tsx").read_text(encoding="utf-8"))
    if not m:
        raise SystemExit(f"src/Uretim.tsx'te {ad} bulunamadı")
    return float(m.group(1))


def wav(flac, hedef):
    """FLAC → WAV, bit derinliği korunur (seslendirme 24 bit, müzik 16 bit)."""
    bit = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "a:0", "-show_entries", "stream=bits_per_raw_sample",
                          "-of", "csv=p=0", str(flac)], capture_output=True, text=True, check=True).stdout.strip()
    kod = "pcm_s24le" if bit.isdigit() and int(bit) > 16 else "pcm_s16le"
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(flac), "-c:a", kod, str(hedef)], check=True)


def main():
    girdi = Path(sys.argv[1])
    ref = os.environ.get("GITHUB_REF_NAME", "")
    if not ref.startswith("is/") or not KIMLIK.match(ref[3:]):
        raise SystemExit(f"dal 'is/<ek>' biçiminde değil: {ref!r}")
    ek = ref[3:]
    is_ = json.loads(Path("is/is.json").read_text(encoding="utf-8"))
    bas, son = sabit("BAS"), sabit("SON")
    for d in ("out/hat", "public/ses", "public/muzik"):
        (girdi / d).mkdir(parents=True, exist_ok=True)

    isler, videolar = [], []
    for v in is_.get("videolar", []):
        vid, stil = str(v.get("id", "")), str(v.get("stil", "2d")).lower()
        if not KIMLIK.match(vid) or stil not in ("2d", "3d"):
            print(f"::warning::geçersiz kayıt atlandı: {v!r}")
            continue
        if len(videolar) >= EN_COK_VIDEO:
            print(f"::warning::{vid}: bir işte en çok {EN_COK_VIDEO} video, atlandı")
            continue
        props, ses, muzik = Path(f"is/hat/{vid}.props.json"), Path(f"is/ses/{vid}.flac"), Path(f"is/muzik/{vid}.flac")
        eksik = [str(p) for p in (props, ses, muzik) if not p.is_file()]
        if eksik:
            print(f"::warning::{vid}: dosya yok {eksik}, atlandı")
            continue
        p = json.loads(props.read_text(encoding="utf-8"))
        sure = float(p.get("sure") or 0)
        if p.get("id") != vid or not 1 <= sure <= 600:
            print(f"::warning::{vid}: props tutarsız (id {p.get('id')!r}, süre {sure}), atlandı")
            continue
        (girdi / "out/hat" / f"{vid}.props.json").write_bytes(props.read_bytes())
        wav(ses, girdi / "public/ses" / f"{vid}.wav")
        wav(muzik, girdi / "public/muzik" / f"{vid}.wav")

        kare = math.floor((bas + sure + son) * FPS + 0.5)   # Root.tsx: Math.round((BAS + sure + SON) * 30)
        if stil == "3d":
            n = max(1, min(EN_COK_PARCA, math.ceil(kare / PARCA_KARE)))
            for k in range(n):
                a = k * kare // n
                b = "" if k == n - 1 else str((k + 1) * kare // n - 1)   # son parça açık uçlu: "a-" = sona kadar
                isler.append({"ad": f"{vid} 3d {k + 1}/{n}", "id": vid, "tur": "parca", "n": k, "a": a, "b": b})
            isler.append({"ad": f"{vid} 3d ses", "id": vid, "tur": "ses", "n": 0, "a": 0, "b": ""})
        else:
            n = 1
            isler.append({"ad": f"{vid} 2d", "id": vid, "tur": "tam", "n": 0, "a": 0, "b": ""})
        videolar.append({"id": vid, "stil": stil, "kare": kare, "parca": n if stil == "3d" else 0})
        print(f"{vid}: {stil} · {sure:.1f} sn · {kare} kare" + (f" · {n} parça" if stil == "3d" else ""))

    if not isler:
        raise SystemExit("basılacak geçerli video yok")
    with open(os.environ.get("GITHUB_OUTPUT", os.devnull), "a", encoding="utf-8") as f:
        f.write(f"ek={ek}\n")
        f.write("isler=" + json.dumps(isler, ensure_ascii=True) + "\n")
        f.write("videolar=" + json.dumps(videolar, ensure_ascii=True) + "\n")
    print(f"{len(videolar)} video · {len(isler)} basım işi")


if __name__ == "__main__":
    main()
