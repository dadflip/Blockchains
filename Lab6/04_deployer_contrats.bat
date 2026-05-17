@echo off
chcp 65001 >nul
cls
echo ============================================
echo  LAB 6 - TRUFFLE : Deployer les contrats
echo ============================================
echo.
echo Deploie les contrats sur Ganache
echo Prerequis : Ganache doit tourner
echo.
echo IMPORTANT : Notez l'adresse du contrat Adoption !
echo Elle sera necessaire pour le frontend.
echo.
pause

echo.
echo === Deploiement ===
echo.
truffle migrate

echo.
echo === Deploiement termine ===
echo.
echo Si vous voyez une erreur, essayez avec --reset :
echo   truffle migrate --reset
echo.
pause
