#!/bin/sh
# Dijalankan oleh Cron Jobs cPanel dari branch "deploy".
# Menyalin site/ ke public_html, hanya jika ada commit baru.
# Tidak menyentuh .htaccess atau server/. Yang dihapus hanya halaman kelompok keahlian dan dosen
# yang sudah tidak ada di admin.
set -eu
umask 022

SRC=$(cd "$(dirname "$0")" && pwd)
DEST=${DEST:-$HOME/public_html}
MARK="$SRC/.git/last-deployed"
# git di server lama (< 1.8.5), belum mengenal "git -C".
cd "$SRC"
NEW=$(git rev-parse HEAD)

[ "$(cat "$MARK" 2>/dev/null || true)" = "$NEW" ] && exit 0
[ -f "$SRC/site/index.html" ] && [ -d "$DEST" ] || { echo "site/index.html atau $DEST tidak ada" >&2; exit 1; }

# Aset lebih dulu, supaya HTML tiap halaman tidak pernah menunjuk ke file yang belum tersalin.
[ -d "$SRC/site/assets" ] && cp -R "$SRC/site/assets" "$DEST/"

# Pola * melewati dotfile, jadi .htaccess server aman.
for item in "$SRC"/site/*; do
  case "${item##*/}" in
    index.html|server|assets) continue ;;
  esac
  cp -R "$item" "$DEST/"
done

# Halaman dosen (dan kelompok) yang sudah dihapus di admin tidak boleh tertinggal.
for G in research/research-groups id/research/research-groups; do
  [ -f "$SRC/site/$G/index.html" ] || continue
  for page in "$DEST/$G"/*/*/index.html "$DEST/$G"/*/index.html; do
    [ -f "$page" ] && [ ! -f "$SRC/site/${page#"$DEST/"}" ] || continue
    rm -f "$page"
    rmdir "${page%/index.html}" 2>/dev/null || true
  done
done

# index.html terakhir, supaya tidak pernah menunjuk ke asset yang belum tersalin.
cp "$SRC/site/index.html" "$DEST/index.html.new"
mv -f "$DEST/index.html.new" "$DEST/index.html"

echo "$NEW" > "$MARK"
echo "Deploy $NEW selesai"
