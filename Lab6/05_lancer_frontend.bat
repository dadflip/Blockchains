@echo off
chcp 65001 >nul
cls
echo ============================================
echo  LAB 6 - TRUFFLE : Lancer le frontend
echo ============================================
echo.
echo Lance un serveur web local sur le port 3000
echo Ouvre automatiquement la DApp dans le navigateur
echo.
pause

echo.
echo === Lancement du serveur ===
echo.
echo La page va s'ouvrir automatiquement...
echo Si ce n'est pas le cas, allez sur : http://localhost:3000
echo.
echo Prerequis :
echo   - Contrat deploie (adresse notee)
echo   - MetaMask installe et configure
echo   - Ganache en cours d'execution
echo.
npx http-server src -p 3000 -o

echo.
echo Serveur arrete.
echo.
pause
