@echo off
chcp 65001 >nul
cls
echo ============================================
echo  LAB 6 - TRUFFLE : Lancer Ganache
echo ============================================
echo.
echo Lance Ganache CLI sur le port 8545
echo Ce terminal doit rester ouvert !
echo.
pause

echo.
echo === Lancement de Ganache ===
echo.
npx ganache --server.port 8545 --logging.verbose

echo.
echo Ganache arrete.
echo.
pause
