#!/bin/sh
# Publica la web en la carpeta lifesosupport. Necesita la copia de seguridad ya hecha. No toca ninguna otra carpeta.
PATH=/usr/local/bin:/usr/bin:/bin; export PATH
cd /home/www || exit 1
[ -d lifesosupport ] && [ -d lifesosupport-copia-20261228 ] || exit 1
T=/home/www/lifeso-trabajo
mkdir "$T" 2>/dev/null || exit 0
exec >"$T/registro.txt" 2>&1
set -x
curl -sSfL -o "$T/web5.tgz" https://raw.githubusercontent.com/jzcasasola-create/lifesosupport-videos/33787809af138703ba5b3b08bc3f38871b21bb77/web5.tgz || exit 1
S=$(php8.3 -r 'echo hash_file("sha256",$argv[1]);' "$T/web5.tgz" || sha256sum "$T/web5.tgz" | cut -d' ' -f1)
[ "$S" = 5f68028c9a3141f42c738a78e03278a97302add9b748a66e3e899ad7c293c3fe ] || exit 1
tar xzf "$T/web5.tgz" --no-same-owner -C lifesosupport || exit 1
rm -f "$T/web5.tgz"
echo PUBLICADA
