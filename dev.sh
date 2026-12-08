#!/usr/bin/env bash
# Conselhos MT — desenvolvimento local (macOS/Linux), padrão SIGSEAF.
# Regras (SDD-00/00.04 §1.4): portas do .env, detecção de conflito, idempotente,
# identidade validada por cwd antes de qualquer encerramento (aqui: apenas inicia).
set -euo pipefail
cd "$(dirname "$0")"
ROOT="$(pwd -P)"

echo "Iniciando ambiente Conselhos MT (padrao SIGSEAF)..."
echo

if [ ! -f .env ]; then
  echo "AVISO: arquivo .env nao encontrado."
  echo "       Copie o exemplo:  cp .env.example .env   e ajuste as senhas locais."
  echo
fi

# --- leitura de portas do .env (fallback: padrões do projeto) ---
ler_env() {
  local valor=""
  if [ -f .env ]; then
    valor="$(grep -E "^$1=" .env | head -n 1 | cut -d= -f2- | tr -d '\r' || true)"
  fi
  printf '%s' "${valor:-$2}"
}
WEB_PORT="$(ler_env WEB_PORT 3000)"
API_PORT="$(ler_env API_PORT 3001)"

export NODE_ENV=development
mkdir -p logs

pid_na_porta() {
  if command -v lsof >/dev/null 2>&1; then
    lsof -nP -iTCP:"$1" -sTCP:LISTEN -t 2>/dev/null | head -n 1
  elif command -v ss >/dev/null 2>&1; then
    ss -ltnp 2>/dev/null | awk -v p=":$1" '$4 ~ p" " || $4 ~ p"$" {match($0,/pid=([0-9]+)/,m); if (m[1]) {print m[1]; exit}}'
  fi
}

cwd_do_pid() {
  if command -v lsof >/dev/null 2>&1; then
    lsof -a -p "$1" -d cwd -Fn 2>/dev/null | awk '/^n/{sub(/^n/,"");print;exit}'
  fi
}

# iniciar <nome> <porta> <dir> <comando...>
iniciar() {
  local nome="$1" porta="$2" dir="$3"
  shift 3
  if ! command -v lsof >/dev/null 2>&1 && ! command -v ss >/dev/null 2>&1; then
    echo "$nome: NAO iniciada — impossivel verificar a porta $porta (instale lsof ou iproute2/ss)."
    return 1
  fi
  local pid cwd
  pid="$(pid_na_porta "$porta")"
  if [ -n "$pid" ]; then
    cwd="$(cwd_do_pid "$pid" || true)"
    case "$cwd" in
      "$ROOT"|"$ROOT"/*)
        echo "$nome: ja em execucao (PID $pid) — nada a fazer (idempotente)."
        return 0
        ;;
      *)
        echo "CONFLITO: porta $porta ocupada por processo EXTERNO (PID $pid${cwd:+, cwd: $cwd})."
        echo "          $nome NAO sera iniciada. Resolva o conflito manualmente — processos externos nao serao encerrados."
        return 1
        ;;
    esac
  fi
  if [ ! -d "$dir/node_modules" ]; then
    echo "Instalando dependencias de $dir..."
    npm install --prefix "$dir"
  fi
  (cd "$dir" && nohup "$@" >"$ROOT/logs/$(basename "$dir").out" 2>&1 &)
  echo "$nome: iniciada na porta $porta (log: logs/$(basename "$dir").out)."
}

tem_script() { # <dir> <script>
  [ -f "$1/package.json" ] && node -e "const s=require('./$1/package.json').scripts||{};process.exit(s['$2']?0:1)" 2>/dev/null
}

# --- API (NestJS) — inicializacao efetiva em SDD-00/00.06 ---
if tem_script apps/api dev; then
  iniciar "API" "$API_PORT" "apps/api" npm run dev || true
else
  echo "API: script 'dev' ainda nao existe (previsto em SDD-00/00.06 - API OpenAPI)."
  echo
fi

# --- Web (Next.js) — inicializacao efetiva em SDD-01/01.01 ---
if tem_script apps/web dev; then
  iniciar "Web" "$WEB_PORT" "apps/web" npm run dev || true
else
  echo "Web: script 'dev' ainda nao existe (previsto em SDD-01/01.01 - Design system e frontend)."
  echo
fi

echo
echo "Banco de dados: MySQL/MariaDB nativo em 127.0.0.1:$(ler_env MYSQL_PORT 3306) (servico do sistema; nunca encerrado por estes scripts)."
echo "Verifique com:  npm run infra:status"
echo
echo "API (quando disponivel):  http://localhost:$API_PORT  (log: logs/api.out)"
echo "Web (quando disponivel):  http://localhost:$WEB_PORT  (log: logs/web.out)"
echo "Para parar:  ./stop_system.sh"
