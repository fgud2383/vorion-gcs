@echo off
chcp 65001 >nul
title Vorion GCS - Windows PC Kurulumu
echo ============================================
echo   VORION GCS v1.0.0 - Windows PC Kurulumu
echo ============================================
echo.

set "INSTALL_DIR=%LOCALAPPDATA%\VorionGCS"
if not exist "%INSTALL_DIR%" mkdir "%INSTALL_DIR%"
if not exist "%INSTALL_DIR%\icons" mkdir "%INSTALL_DIR%\icons"

copy /Y "%~dp0Vorion-GCS-Baslat.bat" "%INSTALL_DIR%\Vorion-GCS-Baslat.bat" >nul
copy /Y "%~dp0icons\vorion.ico" "%INSTALL_DIR%\icons\vorion.ico" >nul

powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$ws = New-Object -ComObject WScript.Shell; " ^
  "$desktop = [Environment]::GetFolderPath('Desktop'); " ^
  "$sc = $ws.CreateShortcut((Join-Path $desktop 'Vorion GCS.lnk')); " ^
  "$sc.TargetPath = '%INSTALL_DIR%\Vorion-GCS-Baslat.bat'; " ^
  "$sc.WorkingDirectory = '%INSTALL_DIR%'; " ^
  "$sc.IconLocation = '%INSTALL_DIR%\icons\vorion.ico'; " ^
  "$sc.WindowStyle = 7; " ^
  "$sc.Description = 'Vorion GCS - 7 Gunluk IHA Ucus Havasi'; " ^
  "$sc.Save(); " ^
  "$startMenu = Join-Path $env:APPDATA 'Microsoft\Windows\Start Menu\Programs\Vorion GCS.lnk'; " ^
  "$sc2 = $ws.CreateShortcut($startMenu); " ^
  "$sc2.TargetPath = '%INSTALL_DIR%\Vorion-GCS-Baslat.bat'; " ^
  "$sc2.WorkingDirectory = '%INSTALL_DIR%'; " ^
  "$sc2.IconLocation = '%INSTALL_DIR%\icons\vorion.ico'; " ^
  "$sc2.WindowStyle = 7; " ^
  "$sc2.Description = 'Vorion GCS - 7 Gunluk IHA Ucus Havasi'; " ^
  "$sc2.Save()"

echo [OK] Masaustu ve Baslat Menusu kisayollari olusturuldu!
echo [OK] Vorion GCS baslatiliyor...
timeout /t 2 >nul
start "" "%INSTALL_DIR%\Vorion-GCS-Baslat.bat"
