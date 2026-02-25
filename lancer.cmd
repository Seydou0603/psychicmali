@echo off
chcp 65001 >nul
cd /d "%~dp0"

if exist "node_modules" (
    echo Suppression de l'ancien dossier node_modules...
    rmdir /s /q "node_modules"
    if exist "node_modules" (
        echo ECHEC: Supprimez le dossier node_modules a la main puis relancez.
        pause
        exit /b 1
    )
    echo OK.
    echo.
)

echo Installation des dependances...
call npm install
if errorlevel 1 (
    echo.
    echo ERREUR: npm install a echoue.
    echo - Fermez OneDrive ou deplacez le projet hors du dossier OneDrive
    echo - Ou supprimez le dossier node_modules a la main puis relancez ce script
    pause
    exit /b 1
)

echo.
echo Demarrage du serveur Next.js...
call npm run dev

pause
