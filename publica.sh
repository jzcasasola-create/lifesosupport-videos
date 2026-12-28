#!/bin/sh
# Publica la web en la carpeta lifesosupport. Antes guarda una copia de la actual. No toca ninguna otra carpeta.
cd /home/www || exit 1
[ -d lifesosupport ] || exit 1
[ -e lifesosupport-copia-20261228 ] && exit 0
cp -a lifesosupport lifesosupport-copia-20261228 || exit 1
F=/tmp/lifeso5-$$.tgz
curl -sfL -o "$F" https://raw.githubusercontent.com/jzcasasola-create/lifesosupport-videos/33787809af138703ba5b3b08bc3f38871b21bb77/web5.tgz || exit 1
echo "5f68028c9a3141f42c738a78e03278a97302add9b748a66e3e899ad7c293c3fe  $F" | sha256sum -c - || exit 1
tar xzf "$F" --no-same-owner -C lifesosupport
rm -f "$F"
