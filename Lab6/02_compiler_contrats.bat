@echo off
chcp 65001 >nul
cls
echo ============================================
echo  LAB 6 - TRUFFLE : Compiler les contrats
echo ============================================
echo.
echo Compile les contrats Solidity
echo Genere les artifacts (ABI + bytecode)
echo.
pause

echo.
echo === Compilation ===
echo.
truffle compile

echo.
echo === Compilation terminee ===
echo Verifiez le dossier build/contracts/
echo.
pause
