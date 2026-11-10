#!/usr/bin/env bash
# Sincroniza con GitHub y lista los documentos que CAMBIÓ EL COMPAÑERO desde la última vez
# que este PC los vio. Se ejecuta al iniciar sesión (hook) y con /sincro.
# Guarda el último commit visto en .claude/ultimo-visto (local, no se sube).

cd "$(git rev-parse --show-toplevel 2>/dev/null)" || exit 0

if git remote | grep -q .; then
  if ! SALIDA=$(git pull --rebase --autostash 2>&1); then
    echo "AVISO: no se pudo sincronizar con GitHub. DETENTE y avisa al usuario antes de continuar."
    echo "$SALIDA" | tail -5
    exit 0
  fi
fi

VISTO=.claude/ultimo-visto
ACTUAL=$(git rev-parse HEAD 2>/dev/null) || exit 0
YO=$(git config user.email)
ULT=""
[ -f "$VISTO" ] && ULT=$(cat "$VISTO")

echo "== Sincronización del proyecto =="

if [ -z "$ULT" ] || ! git cat-file -e "${ULT}^{commit}" 2>/dev/null; then
  echo "PRIMERA sincronización en este PC. Lee en orden: CLAUDE.md, docs/00 a docs/05 y docs/coordinacion/*."
  echo "$ACTUAL" > "$VISTO"
  exit 0
fi

if [ "$ULT" = "$ACTUAL" ]; then
  echo "SIN CAMBIOS en docs/ ni CLAUDE.md desde tu última sincronización. NO releas los documentos."
  exit 0
fi

CAMB=$(
  for c in $(git rev-list "$ULT..$ACTUAL"); do
    if [ "$(git log -1 --format=%ae "$c")" != "$YO" ]; then
      git diff-tree --no-commit-id --name-only -r "$c" -- docs CLAUDE.md
    fi
  done | sort -u
)

echo "$ACTUAL" > "$VISTO"

if [ -z "$CAMB" ]; then
  echo "SIN CAMBIOS del compañero en docs/ ni CLAUDE.md. NO releas los documentos."
else
  echo "DOCUMENTOS CAMBIADOS por tu compañero. Lee SOLO estos antes de actuar:"
  echo "$CAMB" | sed 's/^/  - /'
fi

LISTA=$(
  for c in $(git rev-list "$ULT..$ACTUAL" | head -10); do
    if [ "$(git log -1 --format=%ae "$c")" != "$YO" ]; then
      git log -1 --format='  %h %an (%ar): %s' "$c"
    fi
  done
)
if [ -n "$LISTA" ]; then
  echo "Commits nuevos de tu compañero:"
  echo "$LISTA"
fi
exit 0
