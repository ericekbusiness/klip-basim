#!/usr/bin/env bash
# ffmpeg kurulumu (apt, ~/apt-arsiv önbelleğiyle; ayna takılırsa 3 deneme).
# 10 Ara 2026: ubuntu-26.04 (20261207.23.1) bir koşuda apt yansı listesini okumadı, yalnız packages.microsoft.com geldi
# → "Unable to locate package ffmpeg" (aralıklı; aynı imaj başka koşuda sağlam). ffmpeg aday değilse Ubuntu arşivi eklenir.
set -uo pipefail
command -v ffmpeg >/dev/null && command -v ffprobe >/dev/null && { ffmpeg -hide_banner -version | head -1; exit 0; }
mkdir -p ~/apt-arsiv/partial
APT="-o DPkg::Lock::Timeout=120 -o Acquire::Retries=3 -o Acquire::http::Timeout=30 -o Acquire::https::Timeout=30"
APT="$APT -o Dir::Cache::Archives=$HOME/apt-arsiv -o APT::Keep-Downloaded-Packages=true"
aday() { apt-cache policy ffmpeg 2>/dev/null | grep -q 'Candidate: [0-9]'; }
for i in 1 2 3; do
  timeout 240 sudo apt-get $APT update -y -q
  if ! aday; then
    KOD=$(. /etc/os-release && echo "$VERSION_CODENAME")
    echo "::warning::apt kaynaklarında ffmpeg yok (imaj kusuru?) → Ubuntu arşivi ekleniyor ($KOD)"
    ls -la /etc/apt/sources.list.d/ || true
    printf 'Types: deb\nURIs: http://azure.archive.ubuntu.com/ubuntu/ http://archive.ubuntu.com/ubuntu/\nSuites: %s %s-updates %s-security\nComponents: main universe\nSigned-By: /usr/share/keyrings/ubuntu-archive-keyring.gpg\n' \
      "$KOD" "$KOD" "$KOD" | sudo tee /etc/apt/sources.list.d/klip-ubuntu.sources >/dev/null
    timeout 240 sudo apt-get $APT update -y -q
  fi
  timeout 420 sudo apt-get $APT install -y -q --no-install-recommends ffmpeg && break
  echo "apt denemesi $i olmadı, yeniden"; sleep 10
done
sudo rm -rf ~/apt-arsiv/partial/* ~/apt-arsiv/lock; sudo chown -R "$(id -u):$(id -g)" ~/apt-arsiv
ffmpeg -hide_banner -version | head -1
