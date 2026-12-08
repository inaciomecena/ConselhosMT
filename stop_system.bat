@echo off
setlocal enabledelayedexpansion
rem Conselhos MT - parada SELETIVA (Windows). So encerra processos confirmados
rem como desta plataforma (identidade via CommandLine/ExecutablePath + raiz do repo).
rem Preserva processos externos e NUNCA toca no MySQL (servico do Windows).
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

echo Parando Conselhos MT (somente processos identificados como desta plataforma)...
call :parar_porta "Web" "!WEB_PORT!"
call :parar_porta "API" "!API_PORT!"

rem Nginx: somente se o executavel pertencer a este diretorio
set "NGINX_PID="
for /f "tokens=5" %%p in ('netstat -ano ^| findstr /R /C:":80 .*LISTENING"') do set "NGINX_PID=%%p"
if defined NGINX_PID (
  set "ID=OUTRO"
  for /f "usebackq delims=" %%c in (`powershell -NoProfile -Command "$p=Get-CimInstance Win32_Process -Filter 'ProcessId=%NGINX_PID%' -ErrorAction SilentlyContinue; if($p -and (($p.CommandLine -like ('*'+$env:CMROOT+'*')) -or ($p.ExecutablePath -like ($env:CMROOT+'*')))){'NOSSO'}else{'OUTRO'}"`) do set "ID=%%c"
  if "!ID!"=="NOSSO" (
    echo Nginx: encerrando PID !NGINX_PID! (identidade confirmada).
    if exist "nginx.exe" (nginx.exe -s quit) else (taskkill /F /PID !NGINX_PID!)
  ) else (
    echo Nginx: porta 80 ocupada por processo EXTERNO (PID !NGINX_PID!) - PRESERVADO.
  )
) else (
  echo Nginx: nada escutando na porta 80.
)

echo.
echo Sistema parado. O MySQL (servico do Windows) permanece ativo - dados preservados.
echo Para reiniciar: start_system.bat
pause
endlocal
exit /b 0

rem ------------------------------------------------------------------
rem parar_porta <nome> <porta>
rem ------------------------------------------------------------------
:parar_porta
set "NOME=%~1"
set "PORTA=%~2"
set "PID="
for /f "tokens=5" %%p in ('netstat -ano ^| findstr /R /C:":%PORTA% .*LISTENING"') do set "PID=%%p"
if not defined PID (
  echo %NOME%: nada escutando na porta %PORTA%.
  exit /b 0
)
set "ID=OUTRO"
for /f "usebackq delims=" %%c in (`powershell -NoProfile -Command "$p=Get-CimInstance Win32_Process -Filter 'ProcessId=%PID%' -ErrorAction SilentlyContinue; if($p -and (($p.CommandLine -like ('*'+$env:CMROOT+'*')) -or ($p.ExecutablePath -like ($env:CMROOT+'*')))){'NOSSO'}else{'OUTRO'}"`) do set "ID=%%c"
if "!ID!"=="NOSSO" (
  echo %NOME%: encerrando PID %PID% (identidade confirmada).
  taskkill /F /PID %PID% >nul 2>&1
) else (
  echo %NOME%: porta %PORTA% ocupada por processo EXTERNO (PID %PID%) - PRESERVADO.
)
exit /b 0
