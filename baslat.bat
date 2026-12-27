@echo off
title SELENE-L1 Uzay Ussu & AEGIS Kalkan
cd /d "%~dp0"

if exist "node_modules\.bin\electron.cmd" (
  echo [SELENE-L1] Masaustu uygulamasi (Electron) baslatiliyor...
  call npx electron .
  exit /b
)

where node >nul 2>nul
if %ERRORLEVEL%==0 (
  echo [SELENE-L1] Yerel sunucu baslatiliyor...
  start "" http://127.0.0.1:4880
  node server\local-app-server.js
) else (
  echo [SELENE-L1] Dogrudan tarayici penceresinde aciliyor...
  start "" "%~dp0renderer\index.html"
)
