@echo off
setlocal
cd /d "%~dp0"

set PORT=8080
set URL=http://localhost:%PORT%/dashboard/

echo ==================================================
echo   WebDesignStudio - Local Gallery Server
echo ==================================================
echo   Serving: %CD%
echo   URL:     %URL%
echo   Press Ctrl+C to stop the server.
echo ==================================================

python -c "import http.server" >nul 2>nul
if %ERRORLEVEL%==0 (
  echo   Runtime: python
  start "" /b cmd /c "timeout /t 2 /nobreak >nul & start "" %URL%"
  python -m http.server %PORT%
  goto :end
)

py -3 -c "import http.server" >nul 2>nul
if %ERRORLEVEL%==0 (
  echo   Runtime: py -3
  start "" /b cmd /c "timeout /t 2 /nobreak >nul & start "" %URL%"
  py -3 -m http.server %PORT%
  goto :end
)

npx --version >nul 2>nul
if %ERRORLEVEL%==0 (
  echo   Runtime: npx serve
  start "" /b cmd /c "timeout /t 2 /nobreak >nul & start "" %URL%"
  npx --yes serve -l %PORT% .
  goto :end
)

echo.
echo [ERROR] Could not find a working Python 3 or Node/npx runtime.
echo Note: Windows Store python.exe stubs do not run http.server.
echo Install Python 3 from python.org or Node.js from nodejs.org.
:end
echo.
pause
