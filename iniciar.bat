@echo off
title Cifras Liturgia & Louvor
echo ==============================================
echo   Iniciando Cifras Liturgia e Louvor...
echo   Abra no seu navegador: http://localhost:8080
echo ==============================================
start http://localhost:8080
python -m http.server 8080 --directory "%~dp0"
pause
