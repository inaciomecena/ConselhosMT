#!/usr/bin/env bash
# Conselhos MT — parar APENAS processos desta plataforma, preservando dados e
# processos externos (SDD-00/00.04 §1.4). Identidade validada por cwd do PID.
# O MySQL (servico do sistema) NUNCA e tocado por este script.
cd "$(dirname "$0")"
ROOT="$(pwd -P)"

echo "Parando Conselhos MT (somente processos identificados como desta plataforma)..."

ler_env() {
  local valor=""
  if [ -f .env ]; then
    valor="$(grep -E "^$1=" .env | head -n 1 | cut -d= -f2- | tr -d '\r' || true)"
  fi
  printf '%s' "${valor:-$2}"
}
WEB_PORT="$(ler_env WEB_PORT 3000)"
API_PORT="$(ler_env API_PORT 3001)"

pid_na_porta() {
  if command -v lsof >/dev/null 2>&1; then
    lsof -nP -iTCP:"$1" -sTCP:LISTEN -t 2>/dev/null | head -n 1
  fi
}

cwd_do_pid() {
  if command -v lsof >/dev/null 2>&1; then
    lsof -a -p "$1" -d cwd -Fn 2>/dev/null | awk '/^n/{sub(/^n/,"");print;exit}'
  fi
}

parar_porta() {
  local nome="$1" porta="$2"
  local pid cwd
  pid="$(pid_na_porta "$porta")"
  if [ -z "$pid" ]; then
    echo "$nome: nada escutando na porta $porta."
    return 0
  fi
  cwd="$(cwd_do_pid "$pid" || true)"
  case "$cwd" in
    "$ROOT"|"$ROOT"/*)
      echo "$nome: encerrando PID $pid (identidade confirmada: $cwd)."
      kill "$pid" 2>/dev/null || true
      for _ in 1 2 3 4 5; do
        kill -0 "$pid" 2>/dev/null || break
        sleep 1
      done
      kill -9 "$pid" 2>/dev/null || true
      ;;
    *)
      echo "$nome: porta $porta ocupada por processo EXTERNO (PID $pid${cwd:+, cwd: $cwd}) — PRESERVADO."
      ;;
  esac
}

parar_porta "Web" "$WEB_PORT"
parar_porta "API" "$API_PORT"

# Nginx: somente se o master pertencer a este diretorio
if command -v lsof >/dev/null 2>&1; then
  nginx_pid="$(lsof -nP -iTCP:80 -sTCP:LISTEN -t 2>/dev/null | head -n 1 || true)"
  if [ -n "$nginx_pid" ]; then
    nginx_cwd="$(cwd_do_pid "$nginx_pid" || true)"
    case "$nginx_cwd" in
      "$ROOT"|"$ROOT"/*)
        echo "Nginx: encerrando (identidade confirmada: $nginx_cwd)."
        [ -x ./nginx ] && ./nginx -s quit 2>/dev/null || kill "$nginx_pid" 2>/dev/null || true
        ;;
      *)
        echo "Nginx: porta 80 por processo EXTERNO (PID $nginx_pid) — PRESERVADO."
        ;;
    esac
  else
    echo "Nginx: nada escutando na porta 80."
  fi
fi

echo
echo "Sistema parado. O MySQL/MariaDB (servico do sistema) permanece ativo - dados preservados."
echo "Para reiniciar: ./start_system.sh"
