@echo off
title Vorion GCS - Baslatiliyor...
set "APP_URL=https://fgud2383.github.io/vorion-gcs/"
set "EDGE=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
set "EDGE64=%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"
set "CHROME=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
set "CHROME86=%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"

if exist "%EDGE%" (
  start "" "%EDGE%" --app="%APP_URL%" --window-size=1180,820
  exit /b
)
if exist "%EDGE64%" (
  start "" "%EDGE64%" --app="%APP_URL%" --window-size=1180,820
  exit /b
)
if exist "%CHROME%" (
  start "" "%CHROME%" --app="%APP_URL%" --window-size=1180,820
  exit /b
)
if exist "%CHROME86%" (
  start "" "%CHROME86%" --app="%APP_URL%" --window-size=1180,820
  exit /b
)
start "" "%APP_URL%"
