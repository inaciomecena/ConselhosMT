@echo off
setlocal enabledelayedexpansion
rem Conselhos MT - subida completa (Windows/VM), padrao SIGSEAF.
rem Idempotente: checa portas, valida identidade, nao toca em processos externos.
cd /d "%~dp0"
set "ROOT=%~dp0"
if "%ROOT:~-1%"=="\" set "ROOT=%ROOT:~0,-1%"
set "CMROOT=%ROOT%"

set "WEB_PORT=3000"
set "API_PORT=3001"
set "MYSQL_PORT=3306"
if exist ".env" (
  for /f "usebackq tokens=1,* delims==" %%a in (`findstr /b /c:"WEB_PORT=" ".env" 2^>nul`) do set "WEB_PORT=%%b"
  for /f "usebackq tokens=1,* delims==" %%a in (`findstr /b /c:"API_PORT=" ".env" 2^>nul`) do set "API_PORT=%%b"
  for /f "usebackq tokens=1,* delims==" %%a in (`findstr /b /c:"MYSQL_PORT=" ".env" 2^>nul`) do set "MYSQL_PORT=%%b"
)
set "WEB_PORT=!WEB_PORT: =!"
set "API_PORT=!API_PORT: =!"
set "MYSQL_PORT=!MYSQL_PORT: =!"

echo Iniciando Conselhos MT (padrao SIGSEAF)...
echo Portas: MySQL=!MYSQL_PORT!  Web=!WEB_PORT!  API=!API_PORT!
echo.

rem --- MySQL: apenas status; o servico e gerenciado pelo Windows ---
netstat -ano | findstr /R /C:":!MYSQL_PORT! .*LISTENING" >nul
if %ERRORLEVEL% EQU 0 (
  echo MySQL: acessivel na porta !MYSQL_PORT!.
) else (
  echo MySQL: NAO acessivel na porta !MYSQL_PORT!.
  echo         Inicie o servico MySQL do Windows:  net start MySQL84
  echo         (nome pode variar - verifique em services.msc)
)
echo.

call :tem_script "apps\api" "start"
if not errorlevel 1 (
  call :subir "API" "!API_PORT!" "apps\api"
  echo.
) else (
  echo API: script "start" ainda nao existe (previsto em SDD-00/00.06).
  echo.
)

call :tem_script "apps\web" "start"
if not errorlevel 1 (
  call :subir "Web" "!WEB_PORT!" "apps\web"
  echo.
) else (
  echo Web: script "start" ainda nao existe (previsto em SDD-01/01.01).
  echo.
)

rem --- Nginx: somente o binario desta plataforma ---
if exist "nginx.exe" (
  set "NGINX_PID="
  for /f "tokens=5" %%p in ('netstat -ano ^| findstr /R /C:":80 .*LISTENING"') do set "NGINX_PID=%%p"
  if defined NGINX_PID (
    echo Nginx: porta 80 ja ocupada - nao alterando processo existente.
  ) else (
    start "conselhosmt-nginx" /D "%~dp0" nginx.exe
    echo Nginx: iniciado (porta 80).
  )
) else (
  echo Nginx: binario ausente (liberado quando os builds existirem - ver environments.md).
)
echo.

echo Verifique com: npm run infra:status
echo Para parar:     stop_system.bat
pause
endlocal
exit /b 0

rem ------------------------------------------------------------------
rem subir <nome> <porta> <dir>
rem ------------------------------------------------------------------
:subir
set "NOME=%~1"
set "PORTA=%~2"
set "DIR=%~3"
set "PID="
for /f "tokens=5" %%p in ('netstat -ano ^| findstr /R /C:":%PORTA% .*LISTENING"') do set "PID=%%p"
if defined PID (
  set "ID=OUTRO"
  for /f "usebackq delims=" %%c in (`powershell -NoProfile -Command "$p=Get-CimInstance Win32_Process -Filter 'ProcessId=%PID%' -ErrorAction SilentlyContinue; if($p -and (($p.CommandLine -like ('*'+$env:CMROOT+'*')) -or ($p.ExecutablePath -like ($env:CMROOT+'*')))){'NOSSO'}else{'OUTRO'}"`) do set "ID=%%c"
  if "!ID!"=="NOSSO" (
    echo %NOME%: ja em execucao (PID %PID%) - idempotente.
  ) else (
    echo CONFLITO: porta %PORTA% ocupada por processo EXTERNO (PID %PID%). %NOME% NAO iniciada.
  )
  exit /b 0
)
if not exist "%DIR%\node_modules" call npm install --prefix "%DIR%"
start "conselhosmt-%NOME%" /D "%~dp0" cmd /c "cd %DIR% && npm start"
echo %NOME%: iniciada na porta %PORTA%.
exit /b 0

rem ------------------------------------------------------------------
rem tem_script <dir> <script>  — errorlevel 0 se o script existir
rem ------------------------------------------------------------------
:tem_script
node -e "const s=require('./%~1/package.json').scripts||{};process.exit(s['%~2']?0:1)" 2>nul
exit /b %ERRORLEVEL%
