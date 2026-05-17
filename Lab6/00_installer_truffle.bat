@echo off
chcp 65001 >nul
cls
echo ============================================
echo  LAB 6 - TRUFFLE : Installation des dependances
echo ============================================
echo.
echo Installe Truffle et les dependances du projet
echo.
pause

echo.
echo === Installation de Truffle globalement ===
echo.
npm install -g truffle

echo.
echo === Installation des dependances du projet ===
echo.
npm install

echo.
echo === Verification ===
echo.
truffle version

echo.
echo === Installation terminee ===
echo.
pause
