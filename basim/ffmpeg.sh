#!/usr/bin/env bash
# ffmpeg kurulumu (apt, ~/apt-arsiv önbelleğiyle; ayna takılırsa 3 deneme).
set -uo pipefail
command -v ffmpeg >/dev/null && command -v ffprobe >/dev/null && { ffmpeg -hide_banner -version | head -1; exit 0; }
mkdir -p ~/apt-arsiv/partial
APT="-o DPkg::Lock::Timeout=120 -o Acquire::Retries=3 -o Acquire::http::Timeout=30 -o Acquire::https::Timeout=30"
APT="$APT -o Dir::Cache::Archives=$HOME/apt-arsiv -o APT::Keep-Downloaded-Packages=true"
for i in 1 2 3; do
  timeout 240 sudo apt-get $APT update -y -q && timeout 420 sudo apt-get $APT install -y -q --no-install-recommends ffmpeg && break
  echo "apt denemesi $i olmadı, yeniden"; sleep 10
done
sudo rm -rf ~/apt-arsiv/partial/* ~/apt-arsiv/lock; sudo chown -R "$(id -u):$(id -g)" ~/apt-arsiv
ffmpeg -hide_banner -version | head -1
