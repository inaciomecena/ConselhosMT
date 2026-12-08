# Ambientes e configuração — Conselhos MT

Referência de ambientes, versões e preparação de máquina (SDD-00/00.03; ADR-011).
Complementa o [README](../../README.md) e o [ADR-011 — Implantação e ambientes](adr/ADR-011.md).

## 1. Versões adotadas

| Ferramenta | Versão | Onde é fixada | Justificativa |
|---|---|---|---|
| Node.js | **26 LTS** (recomendado) | `.nvmrc` | LTS corrente em 2026; compatível com Next.js e NestJS. Mínimo suportado: `>=20.9` (campo `engines` do `package.json`). |
| npm | **>= 10** (recomendado 11+) | `engines.npm` | Workspaces e `npm ci` no lockfile v3. |
| Docker Compose | **>= 2.24** (v2 CLI) | documentado aqui | Interpolação `${VAR:?}` e healthcheck; testado com Compose v5.5.1. |
| Docker Engine/ Desktop | qualquer estável recente | documentado aqui | Testado com Docker 29.8.2. |
| MySQL | **8.4** (LTS) | `docker-compose.yml` (`image: mysql:8.4`) | LTS estável, compatível com Prisma, imagens multi-arch (Apple Silicon/Linux/WSL2). **Nunca tag `latest`.** |
| Lockfile | `package-lock.json` versionado | raiz | Reprodutibilidade via `npm ci`. |

> **Política de versões:** somente releases estáveis (sem beta/RC). Upgrade de versão exige justificativa registrada em PROGRESSO.md e testes executados (ADR do diretório de ADRs).

### Compatibilidade de sistemas

- **macOS com Apple Silicon** — suportado (Docker Desktop; imagens multi-arch).
- **Linux** — suportado (Docker Engine + Compose plugin).
- **Windows / Windows Server** — execução e implantação possíveis via WSL2 (dev) e como alvo de implantação; os comandos abaixo usam sintaxe compatível com shells POSIX e PowerShell é citada quando difere.
- A aplicação **não depende de Docker em produção**: Docker é recurso do ambiente local/teste (ADR-011). Em produção o MySQL pode ser um serviço gerenciado ou instalação nativa.

Requisitos de desenvolvimento: Node (ver `.nvmrc`), npm, Docker Desktop/Engine com Compose v2, Git. Nenhum caminho absoluto é usado na configuração.

## 2. Responsabilidades dos ambientes

### Desenvolvimento (implementado nesta microtarefa)
- Execução local via Docker Compose (`docker-compose.yml`).
- Banco dedicado `conselhos_dev`, usuário da aplicação `conselhos_app` (não-root).
- Dados fictícios exclusivamente (seeds futuros — ADR-004).
- `LOG_LEVEL=info`/`debug` para diagnóstico (ADR-015).
- Armazenamento local em `./var/storage` quando o driver `local` estiver em uso (ADR-007).

### Testes (documentado; implementação nos SDDs de teste)
- Banco ou **schema independente** (ex.: `conselhos_test`), isolado do desenvolvimento.
- Limpeza controlada por suíte; **proibido** apontar testes para banco de produção.
- Os testes atuais (`npm test`) são estruturais e não tocam banco.

### Homologação (documentado — SDD-13)
- Configuração semelhante à produção.
- Dados fictícios ou devidamente anonimizados.
- Validação funcional, visual e de segurança antes de qualquer publicação real.

### Produção (documentado — ADR-011/010)
- Segredos exclusivamente externos ao repositório (gerenciador de segredos do provedor).
- HTTPS obrigatório; banco protegido, não exposto publicamente.
- Backups automáticos com restore testado periodicamente.
- Logs controlados e sem segredos/dados pessoais (ADR-015).
- Armazenamento de documentos persistente (bucket S3 compatível — ADR-007).

## 3. Infraestrutura local

`docker-compose.yml` na raiz executa **apenas o MySQL 8.4** neste momento:

- `restart: unless-stopped` (reinicialização controlada; não reinicia com política agressiva).
- Volume persistente nomeado `conselhos-mt-mysql-data`.
- **Healthcheck** com `mysqladmin ping` (variáveis resolvidas dentro do container, sem segredo no arquivo).
- Charset/collation `utf8mb4`/`utf8mb4_unicode_ci` e `--default-time-zone=+00:00` (datas em UTC — regra do projeto).
- Porta publicada somente em `127.0.0.1:${MYSQL_PORT:-3306}` (loopback; nunca `0.0.0.0`).
- Credenciais exclusivamente por variáveis do `.env` (compose falha com mensagem orientativa se ausentes).
- Redis, BullMQ e MinIO **não** são serviços desta etapa (sem consumidores — ADR-012/007).

## 4. Comandos de infraestrutura

| Comando | Efeito | Destrutivo? |
|---|---|---|
| `npm run infra:up` | Sobe o MySQL em background (`docker compose up -d`) | Não |
| `npm run infra:down` | Para os serviços **preservando dados** (`docker compose down`, sem `-v`) | Não |
| `npm run infra:status` | Estado dos serviços e healthcheck (`docker compose ps`) | Não |
| `npm run infra:logs` | Últimas 200 linhas de log do MySQL | Não |

> ⚠️ **PROCEDIMENTO DESTRUTIVO (não é rotina):** `docker compose down -v` **exclui o volume e todos os dados do banco local**. Nunca execute sem confirmar; nunca execute contra produção. Não existe script npm para essa operação justamente para evitá-la.

## 5. Roteiro — preparar uma máquina nova

1. **Pré-requisitos:** instalar Git, Node.js LTS (ou `nvm install` na raiz do repo usa o `.nvmrc`), Docker Desktop/Engine com plugin Compose v2 (Linux: siga a doc oficial; Windows: ative WSL2).
2. **Clonar:** `git clone <url-do-repositorio> && cd ConselhosMT`
3. **Versão do Node:** `nvm use` (usa o `.nvmrc`; sem nvm, instale a mesma versão). Confirme com `node --version`.
4. **Dependências:** `npm ci` (reproduz o `package-lock.json`; use `npm install` só para alterar dependências).
5. **Configuração local:** `cp .env.example .env` (Windows: `copy .env.example .env`) e ajuste as senhas locais.
6. **Iniciar o MySQL:** `npm run infra:up`
7. **Saúde dos serviços:** `npm run infra:status` — aguarde `healthy` (ou `npm run infra:logs`).
8. **Validar a conexão com o usuário da aplicação:**
   ```sh
   docker compose exec -T mysql sh -c 'mysql -u"$MYSQL_USER" -p"$MYSQL_PASSWORD" -D"$MYSQL_DATABASE" -e "SELECT VERSION(), @@character_set_server, @@time_zone;"'
   ```
   (as variáveis vêm do ambiente do container — nada de senha em linha de comando.)
9. **Testes:** `npm test` e `npm run typecheck`.
10. **Encerrar preservando dados:** `npm run infra:down` (o volume `conselhos-mt-mysql-data` permanece).

## 6. Problemas comuns

| Sintoma | Causa provável | Solução |
|---|---|---|
| `port is already allocated` / conflito de porta | Outro MySQL/instância usando 3306 | Mude `MYSQL_PORT` no `.env` e `DATABASE_URL` em conjunto; reexecute `infra:up` |
| `Cannot connect to the Docker daemon` | Docker Desktop parado (macOS/Windows) ou service parado (Linux) | Abra o Docker Desktop / `sudo systemctl start docker` — depois `npm run infra:up` |
| `MYSQL_PASSWORD não definido — copie .env.example...` | `.env` ausente ou incompleto | `cp .env.example .env` e preencha |
| Falha de autenticação ao conectar | `DATABASE_URL` divergente de `MYSQL_USER`/`MYSQL_PASSWORD`/`MYSQL_DATABASE` | Alinhe as variáveis no `.env` (a URL deve usar o mesmo usuário/senha/banco) e recrie o container se o usuário já foi criado com outra senha (usuário é criado no primeiro boot do volume) |
| `Exec format error` / erro de arquitetura | Imagem não compatível com o arch | `mysql:8.4` é multi-arch; verifique se o Docker roda em modo emulado correto no Apple Silicon e reinicie o daemon |
| Container reiniciando (`loop`) | Senha/root password inválida no primeiro boot com volume existente | Volume antigo preserva usuário antigo: `infra:down` e suba de novo apenas após alinhar `.env` (excluir volume = destrutivo, requer confirmação) |
| Permissão negada em `./var/storage` | Driver `local` criando diretório | Crie manualmente `mkdir -p var/storage` ou ajuste permissões (caminho relativo, sem caminhos absolutos) |
| `npm ci` falha | Node fora da faixa `engines` ou lockfile desatualizado | Use o `.nvmrc`; se o lockfile mudou, confirme com quem alterou antes de `npm install` |

## 7. Marcos do roadmap — onde os frameworks são inicializados

Para evitar lacunas (SDD-00/00.03 §9), a instalação/inicialização efetiva dos frameworks está registrada:

| Marcos | Microtarefa |
|---|---|
| Prisma + schema inicial + primeira migration | **SDD-00 / 00.05 — Migrations** |
| NestJS + aplicação + healthcheck + Swagger/OpenAPI | **SDD-00 / 00.06 — API OpenAPI** |
| ESLint/Prettier + `npm run lint` | **SDD-00 / 00.04 — CI** |
| Next.js + Tailwind + shadcn/ui + `packages/ui` (tokens/componentes) | **SDD-01 / 01.01 — Design system e frontend** (execução visual no SDD-01, conforme autorização) |
| Playwright + axe | **SDD-01/00.04** conforme gates de UI (SDD-01) |

Nesta microtarefa (00.03) **nenhum framework foi instalado** — apenas infraestrutura e documentação.

## 8. Segurança do ambiente

- `.env` está no `.gitignore`; `.env.example` é o único arquivo versionável com variáveis (exemplos).
- Nenhuma credencial real versionada; teste automatizado falha se existir `.env` versionável na raiz (`test/arquitetura.test.js`).
- Banco local com usuário dedicado (não-root) e porta restrita ao loopback.
- Nenhum segredo em logs, relatórios ou saídas de teste (variáveis resolvidas dentro do container; consultas de validação não imprimem senhas).
- Separação dev/teste/homologação/prod descrita na seção 2; produção exige segredos externos (ADR-010/011).
