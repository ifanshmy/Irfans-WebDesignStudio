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

start "" "%URL%"

where python >nul 2>nul
if %ERRORLEVEL%==0 (
  python -m http.server %PORT%
  goto :eof
)

where py >nul 2>nul
if %ERRORLEVEL%==0 (
  py -m http.server %PORT%
  goto :eof
)

where npx >nul 2>nul
if %ERRORLEVEL%==0 (
  npx --yes serve -l %PORT% .
  goto :eof
)

echo.
echo [ERROR] Could not find Python or Node/npx to start a local HTTP server.
echo Install Python 3 or Node.js, or serve this folder with any static server.
pause
