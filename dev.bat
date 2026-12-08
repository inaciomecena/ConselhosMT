@echo off
setlocal enabledelayedexpansion
rem Conselhos MT - desenvolvimento (Windows), padrao SIGSEAF.
rem Regras (SDD-00/00.04 1.4): portas do .env, conflito detectado e abortado,
rem idempotente, nunca encerra processos externos, MySQL intocado.
cd /d "%~dp0"
set "ROOT=%~dp0"
if "%ROOT:~-1%"=="\" set "ROOT=%ROOT:~0,-1%"
set "CMROOT=%ROOT%"

set "WEB_PORT=3000"
set "API_PORT=3001"
if exist ".env" (
  for /f "usebackq tokens=1,* delims==" %%a in (`findstr /b /c:"WEB_PORT=" ".env" 2^>nul`) do set "WEB_PORT=%%b"
  for /f "usebackq tokens=1,* delims==" %%a in (`findstr /b /c:"API_PORT=" ".env" 2^>nul`) do set "API_PORT=%%b"
)
set "WEB_PORT=!WEB_PORT: =!"
set "API_PORT=!API_PORT: =!"

echo Iniciando ambiente Conselhos MT (padrao SIGSEAF)...
echo Portas: Web=!WEB_PORT!  API=!API_PORT!
echo.

if not exist ".env" (
  echo AVISO: arquivo .env nao encontrado.
  echo        Copie o exemplo:  copy .env.example .env   e ajuste as senhas locais.
  echo.
)

set "NODE_ENV=development"

call :tem_script "apps\api" "dev"
if not errorlevel 1 (
  call :iniciar "API" "!API_PORT!" "apps\api" "npm run dev"
  echo.
) else (
  echo API: script "dev" ainda nao existe (previsto em SDD-00/00.06 - API OpenAPI).
  echo.
)

call :tem_script "apps\web" "dev"
if not errorlevel 1 (
  call :iniciar "Web" "!WEB_PORT!" "apps\web" "npm run dev"
  echo.
) else (
  echo Web: script "dev" ainda nao existe (previsto em SDD-01/01.01 - Design system e frontend).
  echo.
)

echo Banco de dados: MySQL nativo em 127.0.0.1:3306 (servico do Windows; nunca encerrado por estes scripts).
echo Verifique com:  npm run infra:status
echo.
echo API (quando disponivel):  http://localhost:!API_PORT!
echo Web (quando disponivel):  http://localhost:!WEB_PORT!
echo Para parar:  stop_system.bat
if "%~1"=="--pause" pause
endlocal
exit /b 0

rem ------------------------------------------------------------------
rem iniciar <nome> <porta> <dir> <comando>
rem ------------------------------------------------------------------
:iniciar
set "NOME=%~1"
set "PORTA=%~2"
set "DIR=%~3"
set "CMDAPP=%~4"

rem porta livre?
set "PID="
for /f "tokens=5" %%p in ('netstat -ano ^| findstr /R /C:":%PORTA% .*LISTENING"') do set "PID=%%p"
if not defined PID goto :livre

rem porta ocupada: validar identidade do processo
set "ID=OUTRO"
if defined PID (
  for /f "usebackq delims=" %%c in (`powershell -NoProfile -Command "$p=Get-CimInstance Win32_Process -Filter 'ProcessId=%PID%' -ErrorAction SilentlyContinue; if($p -and (($p.CommandLine -like ('*'+$env:CMROOT+'*')) -or ($p.ExecutablePath -like ($env:CMROOT+'*')))){'NOSSO'}else{'OUTRO'}"`) do set "ID=%%c"
)
if "!ID!"=="NOSSO" (
  echo %NOME%: ja em execucao (PID %PID%) - nada a fazer (idempotente).
  exit /b 0
)
echo CONFLITO: porta %PORTA% ocupada por processo EXTERNO (PID %PID%).
echo           %NOME% NAO sera iniciada. Resolva o conflito manualmente -
echo           processos externos nao serao encerrados.
exit /b 1

:livre
if not exist "%DIR%\node_modules" (
  echo Instalando dependencias de %DIR%...
  call npm install --prefix "%DIR%"
)
start "conselhosmt-%NOME%" cmd /k "cd /d %DIR% && %CMDAPP%"
echo %NOME%: iniciada na porta %PORTA%.
exit /b 0

rem ------------------------------------------------------------------
rem tem_script <dir> <script>  — errorlevel 0 se o script existir
rem ------------------------------------------------------------------
:tem_script
node -e "const s=require('./%~1/package.json').scripts||{};process.exit(s['%~2']?0:1)" 2>nul
exit /b %ERRORLEVEL%
