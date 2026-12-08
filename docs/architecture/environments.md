# Ambientes e configuração — Conselhos MT

Referência de ambientes, versões e preparação de máquina (SDD-00/00.03; ADR-011 revisado).
Complementa o [README](../../README.md) e o [ADR-011 — Implantação e ambientes](adr/ADR-011.md).

> **Decisão de infraestrutura (2026-12-08):** a plataforma **não usa Docker** em nenhum
> ambiente. A arquitetura segue o padrão operacional do **SIGSEAF**: MySQL nativo como
> serviço do sistema, aplicações Node executadas diretamente, scripts `.bat` (Windows) e
> `.sh` (macOS/Linux), `nginx.exe` como reverse proxy na VM Windows de execução.
> Esta decisão substitui a menção a Docker Compose/containers do enunciado original da
> microtarefa 00.03 (divergência registrada em PROGRESSO.md e no ADR-011).

## 1. Versões e pré-requisitos adotados

| Ferramenta | Versão                                            | Onde é fixada                       | Justificativa                                                                                                                                                                                                                                                                                                                                                                                             |
| ---------- | ------------------------------------------------- | ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Node.js    | **26 LTS** (recomendado)                          | `.nvmrc`                            | Status **LTS confirmado em fonte oficial** (nodejs.org/about/previous-releases: v26 "Lithium" em LTS; v27 é Alpha, excluída). Compatibilidade verificada nos `engines` dos pacotes oficiais: Next 16 (`>=20.9`), NestJS 12 (`>=20`), Prisma 7 (`^22.18 \|\| ^24.11 \|\| >=26`), ESLint 10, Vitest 5 — o piso do projeto (`^22.18.0 \|\| ^24.11.0 \|\| >=26.0.0`) segue a restrição mais estrita (Prisma). |
| npm        | **>= 10** (recomendado 11+)                       | `engines.npm`                       | Workspaces e `npm ci` com lockfile.                                                                                                                                                                                                                                                                                                                                                                       |
| MySQL      | **8.4 LTS** na VM Windows de produção/homologação | documentado aqui                    | Compatível com Prisma (ADR-004); instalado como **serviço do Windows** (padrão SIGSEAF). **Sem Docker.**                                                                                                                                                                                                                                                                                                  |
| MariaDB    | provisório em **desenvolvimento** apenas          | documentado aqui                    | **Não é equivalente ao MySQL em todos os aspectos** — restrições em ADR-004: sem funcionalidades exclusivas do MariaDB; migrations e consultas críticas validadas no MySQL 8.4; diferenças de charset, collation, tipos, JSON, índices e datas consideradas.                                                                                                                                              |
| Lockfile   | `package-lock.json` versionado                    | raiz                                | Reprodutibilidade via `npm ci`.                                                                                                                                                                                                                                                                                                                                                                           |
| nginx      | binário (Windows `nginx.exe`) na VM               | liberado quando os builds existirem | **Reverse proxy** do Next.js (SSR/SSG/ISR) e do NestJS, padrão SIGSEAF adaptado (`release/conf/nginx.conf`).                                                                                                                                                                                                                                                                                              |

**Pré-requisitos de desenvolvimento:** Git, Node.js (`.nvmrc`), npm, MySQL 8.4+ **ou** MariaDB+ nativo (serviço do sistema). **Docker não é pré-requisito.**

### Compatibilidade de sistemas

- **Windows / Windows Server (VM de execução)** — alvo principal: MySQL como serviço Windows, scripts `dev.bat`, `start_system.bat`, `stop_system.bat`, `nginx.exe`.
- **macOS (Apple Silicon)** — desenvolvimento: `dev.sh`, `start_system.sh`, `stop_system.sh`, MySQL/MariaDB via Homebrew.
- **Linux** — suportado: mesmos `.sh` + MySQL via systemd.
- A aplicação **não depende de Docker em produção nem em dev** — apenas de Node, npm e MySQL nativo.

## 2. Responsabilidades dos ambientes

### Desenvolvimento (implementado nesta microtarefa)

- Execução local via `dev.bat` / `dev.sh` (instala dependências se faltarem e sobem API/Web quando existirem).
- Banco dedicado `conselhos_dev`, usuário da aplicação `conselhos_app` (nunca root — ADR-004).
- Dados fictícios exclusivamente (seeds futuros).
- `LOG_LEVEL=info`/`debug` para diagnóstico (ADR-015); logs em `logs/*.out` (padrão SIGSEAF, ignorados pelo Git).
- Armazenamento local em `./var/storage` quando o driver `local` estiver em uso (ADR-007).

### Testes (documentado; implementação nos SDDs de teste)

- Banco ou **schema independente** (ex.: `conselhos_test`), isolado do desenvolvimento.
- Limpeza controlada por suíte; **proibido** apontar testes para banco de produção.
- Os testes atuais (`npm test`) são estruturais e não tocam banco (SQLite em memória é opção aceita para testes unitários, como no SIGSEAF).

### Homologação (documentado — SDD-13)

- Mesma topologia da VM de produção (MySQL serviço + Node + nginx), configuração equivalente.
- Dados fictícios ou devidamente anonimizados; validação funcional, visual e de segurança.

### Produção (documentado — ADR-011/010)

- VM Windows: MySQL como serviço (início automático), aplicações Node, `nginx.exe` na porta 80.
- **Timezone do servidor MySQL:** configurar `time_zone='+00:00'` no `my.ini` da VM (o padrão `SYSTEM` diverge da estratégia UTC do projeto — validação local confirmou o uso por sessão; pendência registrada).
- Segredos exclusivamente fora do repositório (variáveis de ambiente da VM).
- HTTPS (certificado no nginx), banco não exposto externamente, backups com restore testado.
- Logs controlados e sem segredos/dados pessoais (ADR-015); armazenamento persistente (`./var/storage` ou S3 — ADR-007).

## 3. Scripts de infraestrutura

### Ciclo da aplicação (padrão SIGSEAF)

| Comando                                      | Efeito                                                                                                                 |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `dev.bat` (Windows) / `dev.sh` (macOS/Linux) | Dev: instala dependências se faltarem e sobem API/Web em janelas/log separados                                         |
| `start_system.bat` / `start_system.sh`       | Sobe o que existir de forma **idempotente** (checa portas antes; inicia MySQL guidance, API, Web e nginx se presentes) |
| `stop_system.bat` / `stop_system.sh`         | Para **somente** os processos nas portas 3000/3001 (+ nginx), preservando o MySQL e demais processos da máquina        |
| `npm run infra:status`                       | Checagem de portas 3306/3000/3001 em 127.0.0.1 com orientação (exit 1 se o banco estiver fora)                         |

### Ciclo do banco (serviço nativo do sistema — fora do alcance dos scripts npm)

| Ambiente         | Iniciar                                    | Parar                        |
| ---------------- | ------------------------------------------ | ---------------------------- |
| Windows (VM)     | `net start MySQL84` (ou `services.msc`)    | `net stop MySQL84`           |
| macOS (Homebrew) | `brew services start mariadb` (ou `mysql`) | `brew services stop mariadb` |
| Linux (systemd)  | `sudo systemctl start mysql`               | `sudo systemctl stop mysql`  |

> ⚠️ **PROCEDIMENTOS DESTRUTIVOS (não rotineiros, exigem confirmação):**
>
> - `docker...` — **não existe mais** nesta plataforma (sem Docker).
> - `DROP DATABASE conselhos_dev;` / `DROP USER ...` — **perde dados locais**.
> - `brew services stop`/`net stop` do MySQL — derruba o banco de **todos** os projetos da máquina; use apenas quando necessário.
> - Exclusão de volume não se aplica (não há Docker); backups são a única proteção real.

## 4. Roteiro — preparar uma máquina nova

1. **Pré-requisitos:** Git; Node.js LTS (ou `nvm install` na raiz usa o `.nvmrc`); MySQL 8.4+ ou MariaDB+ nativo (Windows: instalador oficial → serviço `MySQL84`; macOS: `brew install mysql`/`mariadb`). **Docker não é necessário.**
2. **Clonar:** `git clone <url-do-repositorio> && cd ConselhosMT`
3. **Versão do Node:** `nvm use` (usa o `.nvmrc`); confirme com `node --version`.
4. **Dependências:** `npm ci` (reproduz o lockfile).
5. **Configuração local:** `copy .env.example .env` (Windows) ou `cp .env.example .env` (macOS/Linux) e ajuste as senhas locais.
6. **Banco:** garanta o serviço MySQL rodando (tabela da seção 3) e crie a base/usuário da aplicação:
   ```sql
   CREATE DATABASE IF NOT EXISTS conselhos_dev CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   CREATE USER IF NOT EXISTS 'conselhos_app'@'localhost' IDENTIFIED BY '<senha-local>';
   GRANT ALL PRIVILEGES ON conselhos_dev.* TO 'conselhos_app'@'localhost';
   FLUSH PRIVILEGES;
   ```
7. **Verificar saúde:** `npm run infra:status` (deve reportar `OK :3306`).
8. **Validar a conexão com o usuário da aplicação** (sem expor senha em logs):
   ```sh
   mysql -u conselhos_app -p -D conselhos_dev -e "SELECT VERSION(), @@character_set_server, @@time_zone;"
   ```
9. **Testes:** `npm test` e `npm run typecheck`.
10. **Executar a aplicação:** `dev.bat`/`dev.sh` (dev) ou `start_system.bat`/`start_system.sh` (subida completa); **encerrar com `stop_system.*` preservando o MySQL e os dados.**

## 5. Problemas comuns

| Sintoma                                             | Causa provável                                                              | Solução                                                                                                                                            |
| --------------------------------------------------- | --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `infra:status` reporta `DOWN :3306`                 | Serviço MySQL parado                                                        | Windows: `net start MySQL84` / `services.msc`; macOS: `brew services start mariadb`; Linux: `sudo systemctl start mysql`                           |
| Porta já em uso (3000/3001/3306)                    | Outro projeto (ex.: SIGSEAF) usando a mesma porta                           | Ajuste `WEB_PORT`/`API_PORT`/`MYSQL_PORT` no `.env` (atualize também `DATABASE_URL`); ou pare o serviço conflitante com `stop_system.*` + inspeção |
| Falha de autenticação ao conectar                   | `DATABASE_URL` divergente de `MYSQL_USER`/`MYSQL_PASSWORD`/`MYSQL_DATABASE` | Alinhe as variáveis no `.env`; usuário criado com outra senha exige recriar o usuário (o banco preserva dados)                                     |
| `ER_ACCESS_DENIED` para `conselhos_app`             | Usuário não criado ou senha divergente                                      | Execute o script SQL da etapa 8 do roteiro                                                                                                         |
| `mysql: command not found` / cliente ausente        | Cliente não instalado                                                       | Instale `mysql`/`mariadb` client ou use o Workbench/pgAdmin equivalente                                                                            |
| Erro de permissão em `./var/storage`                | Diretório inexistente                                                       | `mkdir -p var/storage` (caminho relativo, sem caminhos absolutos)                                                                                  |
| `npm ci` falha                                      | Node fora da faixa `engines` ou lockfile divergente                         | Use o `.nvmrc`; confirme quem alterou o lockfile antes de `npm install`                                                                            |
| Aplicação não sobe em `start_system.*`              | Framework ainda não inicializado                                            | Verifique a seção 6 — API em 00.06, Web em SDD-01                                                                                                  |
| Incompatibilidade de arquitetura (VM/Apple Silicon) | Binário nativo de outro arch                                                | Node/MySQL têm builds oficiais para amd64 e arm64; baixe o instalador correto — nenhum binário do projeto é compilado nesta etapa                  |

## 6. Marcos do roadmap — onde os frameworks são inicializados

| Marcos                                                                              | Microtarefa                                       |
| ----------------------------------------------------------------------------------- | ------------------------------------------------- |
| Prisma + schema inicial + primeira migration                                        | **SDD-00 / 00.05 — Migrations**                   |
| NestJS + aplicação + healthcheck + Swagger/OpenAPI                                  | **SDD-00 / 00.06 — API OpenAPI**                  |
| ESLint/Prettier + `npm run lint`                                                    | **SDD-00 / 00.04 — CI**                           |
| Next.js + Tailwind + shadcn/ui + `packages/ui`                                      | **SDD-01 / 01.01**                                |
| `nginx.conf` da VM (reverse proxy do Next.js SSR/SSG/ISR e do NestJS) e `nginx.exe` | **SDD-01 / 01.02** (quando houver app executável) |
| Playwright + axe                                                                    | **SDD-01** (gates de UI)                          |

Nesta microtarefa (00.03) **nenhum framework foi instalado** — apenas infraestrutura, scripts e documentação.

## 7. Segurança do ambiente

- `.env` no `.gitignore`; `.env.example` é o único arquivo versionável com variáveis (apenas exemplos).
- Nenhuma credencial real versionada; teste automatizado falha se existir `.env` na raiz (`test/arquitetura.test.js`).
- Banco: usuário dedicado (nunca root), escutando em 127.0.0.1, porta padrão 3306 **não exposta publicamente** (firewall da VM deve restringir).
- Nenhum segredo em logs, relatórios ou saídas de teste (scripts imprimem status, nunca senhas).
- Separação dev/teste/homologação/prod na seção 2; produção exige segredos externos (ADR-010/011).
