@echo off
chcp 65001 >nul
cls
echo ============================================
echo  LAB 6 - TRUFFLE : Executer les tests
echo ============================================
echo.
echo Lance les tests JavaScript et Solidity
echo Prerequis : Ganache doit tourner sur le port 8545
echo.
pause

echo.
echo === Tests en cours... ===
echo.
truffle test

echo.
echo === Tests termines ===
echo.
pause
