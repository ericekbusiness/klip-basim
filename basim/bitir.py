"""klip-basim · 3) bitir: basılan parçalar → son video + 4 kare; 4) topla: sonuc.json.

  python3 basim/bitir.py video <parça klasörü> <son klasörü>   (VIDEOLAR: tek video ya da liste) → <id>.mp4, <id>-<p>.jpg, <id>.sonuc.json
  python3 basim/bitir.py topla <son klasörü>                    (VIDEOLAR: plan'ın bütün listesi) → sonuc.json

Özel depodaki hat/bas.mjs ile aynı son işlem:
  3D: parçalar kayıpsız birleşir (-c copy) + ayrı basılan ses → crf 21/25/29/33 merdiveni (≤ 12 MB), ses −14 LUFS.
  2B: görüntü kopyalanır, ses −14 LUFS; 12 MB'ı aşarsa crf 26/30/33 ile yeniden kodlanır (yeniden BASILMAZ).
Denetim: 1080×1920, ses izi var, süre kare sayısına uyuyor, ≤ 12 MB. Kareler: <id>-<p>.jpg (p = 0.08 0.35 0.6 0.85, 540 px).
topla → GITHUB_OUTPUT: tamam, eksik.
"""
import json
import os
import re
import subprocess
import sys
import time
from pathlib import Path

SINIR = 12e6
KARELER = ("0.08", "0.35", "0.6", "0.85")
SES = ["-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "48000", "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart"]
KOD = ["-c:v", "libx264", "-preset", "medium", "-pix_fmt", "yuv420p"]


def ff(*a):
    subprocess.run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", *map(str, a)], check=True)


def akislar(f):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "stream=codec_type,width,height:format=duration",
                        "-of", "json", str(f)], capture_output=True, text=True, check=True)
    return json.loads(r.stdout)


def lufs(f):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(f), "-af", "ebur128", "-f", "null", "-"],
                       capture_output=True, text=True)
    m = re.search(r"I:\s+(-?[\d.]+) LUFS\s*\n\s*Threshold", r.stderr)
    return float(m.group(1)) if m else None


class Hata(Exception):
    pass


def uc(v, kaynak, son):
    parcalar = sorted(kaynak.glob("p-*.mp4"), key=lambda p: int(p.stem[2:]))
    if len(parcalar) != v["parca"] or [int(p.stem[2:]) for p in parcalar] != list(range(v["parca"])):
        raise Hata(f"parça eksik: {len(parcalar)}/{v['parca']}")
    ses = kaynak / "ses.wav"
    if not ses.is_file():
        raise Hata("ses parçası yok")
    liste = kaynak / "liste.txt"
    liste.write_text("".join(f"file '{p.resolve().as_posix()}'\n" for p in parcalar), encoding="utf-8")
    ham = kaynak / "ham.mp4"
    ff("-f", "concat", "-safe", "0", "-i", liste, "-c", "copy", ham)
    for crf in (21, 25, 29, 33):
        ff("-i", ham, "-i", ses, "-map", "0:v", "-map", "1:a", *KOD, "-crf", crf, *SES, "-shortest", son)
        if son.stat().st_size <= SINIR:
            return crf
    raise Hata("crf 33'te bile 12 MB üstü")


def iki(v, kaynak, son):
    tam = kaynak / "tam.mp4"
    if not tam.is_file():
        raise Hata("2B basım yok")
    ff("-i", tam, "-c:v", "copy", *SES, son)
    if son.stat().st_size <= SINIR:
        return 22
    for crf in (26, 30, 33):
        ff("-i", tam, *KOD, "-crf", crf, *SES, son)
        if son.stat().st_size <= SINIR:
            return crf
    raise Hata("crf 33'te bile 12 MB üstü")


def denetle(v, son):
    b = akislar(son)
    g = [s for s in b["streams"] if s["codec_type"] == "video"]
    if not g or (g[0]["width"], g[0]["height"]) != (1080, 1920):
        raise Hata(f"çözünürlük {g[0]['width']}x{g[0]['height'] if g else '?'}" if g else "görüntü izi yok")
    if not any(s["codec_type"] == "audio" for s in b["streams"]):
        raise Hata("ses izi yok")
    sure, beklenen = float(b["format"]["duration"]), v["kare"] / 30
    if abs(sure - beklenen) > 0.5:
        raise Hata(f"süre {sure:.2f} sn, beklenen {beklenen:.2f} sn")
    return sure


def videolar():
    v = json.loads(os.environ["VIDEOLAR"])
    return v if isinstance(v, list) else [v]


def bitir(kaynak_kok, cikti):
    """Her video için <id>.mp4 + 4 kare + <id>.sonuc.json (parça sonucu; "topla" birleştirir)."""
    cikti.mkdir(parents=True, exist_ok=True)
    for v in videolar():
        vid, t0 = v["id"], time.time()
        son = cikti / f"{vid}.mp4"
        try:
            crf = (uc if v["stil"] == "3d" else iki)(v, kaynak_kok / vid, son)
            sure = denetle(v, son)
            for p in KARELER:
                ff("-ss", round(sure * float(p), 3), "-i", son, "-frames:v", 1, "-vf", "scale=540:-2", "-q:v", 3, cikti / f"{vid}-{p}.jpg")
            basim = {}
            for f in sorted((kaynak_kok / vid).glob("sure-*.txt")):
                basim[f.stem[5:]] = f.read_text(encoding="utf-8").strip()
            s = {"durum": "tamam", "stil": v["stil"], "mb": round(son.stat().st_size / 1e6, 2), "sure": round(sure, 2),
                 "crf": crf, "lufs": lufs(son), "basim": basim, "bitir_sn": round(time.time() - t0)}
            print(f"✓ {vid} [{v['stil']}]: {s['mb']} MB · {sure:.1f} sn · crf {crf} · {s['lufs']} LUFS")
        except (Hata, subprocess.CalledProcessError, KeyError, ValueError) as e:
            son.unlink(missing_ok=True)
            for p in KARELER:
                (cikti / f"{vid}-{p}.jpg").unlink(missing_ok=True)
            s = {"durum": "hata", "stil": v["stil"], "neden": str(e)[:300]}
            print(f"::error::{vid} [{v['stil']}]: {e}")
        (cikti / f"{vid}.sonuc.json").write_text(json.dumps(s, ensure_ascii=False), encoding="utf-8")


def topla(cikti):
    """Parça sonuçları → sonuc.json (sürümün "bitti" işareti). Sonucu olmayan video = hata."""
    sonuc = {}
    for v in videolar():
        f = cikti / f"{v['id']}.sonuc.json"
        s = json.loads(f.read_text(encoding="utf-8")) if f.is_file() else {"durum": "hata", "stil": v["stil"], "neden": "bitirilemedi"}
        if s["durum"] == "tamam" and not (cikti / f"{v['id']}.mp4").is_file():
            s = {"durum": "hata", "stil": v["stil"], "neden": "mp4 yok"}
        sonuc[v["id"]] = s
        f.unlink(missing_ok=True)
    for f in cikti.glob("*.sonuc.json"):   # listede olmayan artık
        f.unlink()
    (cikti / "sonuc.json").write_text(json.dumps({"surum": 1, "videolar": sonuc}, ensure_ascii=False, indent=1), encoding="utf-8")
    tamam = sum(s["durum"] == "tamam" for s in sonuc.values())
    with open(os.environ.get("GITHUB_OUTPUT", os.devnull), "a", encoding="utf-8") as f:
        f.write(f"tamam={tamam}\neksik={len(sonuc) - tamam}\n")
    with open(os.environ.get("GITHUB_STEP_SUMMARY", os.devnull), "a", encoding="utf-8") as f:
        f.write(f"### Basım: {tamam}/{len(sonuc)} video\n\n| video | stil | durum | MB | sn | LUFS | basım |\n|---|---|---|---|---|---|---|\n")
        for vid, s in sonuc.items():
            f.write(f"| {vid} | {s['stil']} | {s['durum']} {s.get('neden', '')} | {s.get('mb', '')} | {s.get('sure', '')} "
                    f"| {s.get('lufs', '')} | {' · '.join(f'{k} {d}' for k, d in (s.get('basim') or {}).items())} |\n")
    print(f"{tamam}/{len(sonuc)} video hazır")


if __name__ == "__main__":
    if len(sys.argv) == 4 and sys.argv[1] == "video":
        bitir(Path(sys.argv[2]), Path(sys.argv[3]))
    elif len(sys.argv) == 3 and sys.argv[1] == "topla":
        topla(Path(sys.argv[2]))
    else:
        raise SystemExit(__doc__)
