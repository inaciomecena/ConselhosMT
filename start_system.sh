#!/usr/bin/env bash
# Conselhos MT — subir em produção local/homologação (macOS/Linux), padrão SIGSEAF.
# Portas do .env, idempotente, conflitos reportados sem tocar em processos externos.
set -euo pipefail
cd "$(dirname "$0")"
ROOT="$(pwd -P)"

echo "Iniciando Conselhos MT (padrao SIGSEAF)..."
echo

ler_env() {
  local valor=""
  if [ -f .env ]; then
    valor="$(grep -E "^$1=" .env | head -n 1 | cut -d= -f2- | tr -d '\r' || true)"
  fi
  printf '%s' "${valor:-$2}"
}
WEB_PORT="$(ler_env WEB_PORT 3000)"
API_PORT="$(ler_env API_PORT 3001)"
MYSQL_PORT="$(ler_env MYSQL_PORT 3306)"

porta_ativa() {
  node -e "const n=require('net').connect({host:'127.0.0.1',port:Number(process.argv[1])});n.on('connect',()=>{n.destroy();process.exit(0)});n.on('error',()=>process.exit(1))" "$1" 2>/dev/null
}

pid_na_porta() {
  command -v lsof >/dev/null 2>&1 && lsof -nP -iTCP:"$1" -sTCP:LISTEN -t 2>/dev/null | head -n 1
}
cwd_do_pid() {
  command -v lsof >/dev/null 2>&1 && lsof -a -p "$1" -d cwd -Fn 2>/dev/null | awk '/^n/{sub(/^n/,"");print;exit}'
}

subir_app() { # <nome> <porta> <dir>
  local nome="$1" porta="$2" dir="$3"
  if ! porta_ativa "$porta"; then
    if [ ! -d "$dir/node_modules" ]; then npm install --prefix "$dir"; fi
    (cd "$dir" && nohup npm start >"$ROOT/logs/$(basename "$dir").out" 2>&1 &)
    echo "$nome: iniciada na porta $porta (log: logs/$(basename "$dir").out)."
    return 0
  fi
  local pid cwd
  pid="$(pid_na_porta "$porta")"
  cwd="$(cwd_do_pid "${pid:-}" || true)"
  case "$cwd" in
    "$ROOT"|"$ROOT"/*) echo "$nome: ja em execucao (PID $pid) — idempotente." ;;
    *) echo "CONFLITO: porta $porta ocupada por processo EXTERNO (PID ${pid:-?}${cwd:+, cwd: $cwd}). $nome NAO iniciada." ;;
  esac
}

if porta_ativa "$MYSQL_PORT"; then
  echo "MySQL: acessivel na porta $MYSQL_PORT."
else
  echo "MySQL: NAO acessivel na porta $MYSQL_PORT."
  echo "       Inicie o servico do sistema (ex.: brew services start mariadb | sudo systemctl start mysql | net start MySQL84)."
fi
echo

tem_script() { # <dir> <script>
  [ -f "$1/package.json" ] && node -e "const s=require('./$1/package.json').scripts||{};process.exit(s['$2']?0:1)" 2>/dev/null
}

if tem_script apps/api start; then subir_app "API" "$API_PORT" "apps/api"; else
  echo "API: script 'start' ainda nao existe (previsto em SDD-00/00.06)."; fi
echo

if tem_script apps/web start; then subir_app "Web" "$WEB_PORT" "apps/web"; else
  echo "Web: script 'start' ainda nao existe (previsto em SDD-01/01.01)."; fi
echo

# Nginx: somente o binario desta plataforma, idempotente
if [ -x ./nginx ]; then
  if command -v lsof >/dev/null 2>&1 && [ -n "$(pid_na_porta 80)" ]; then
    echo "Nginx: porta 80 ja ocupada — nao alterando processo existente."
  else
    nohup ./nginx >logs/nginx.out 2>&1 &
    echo "Nginx: iniciado (porta 80)."
  fi
else
  echo "Nginx: binario ausente (liberado quando os builds existirem - ver environments.md)."
fi

echo
echo "Verifique com: npm run infra:status"
echo "Para parar:    ./stop_system.sh"
