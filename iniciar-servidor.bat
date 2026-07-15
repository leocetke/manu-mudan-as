@echo off
:: Script auxiliar para iniciar um servidor local de teste (Mudanças Manu)
:: Desenvolvido com carinho para o utilizador testar no próprio ecrã

title Servidor de Testes - Mudanças Manu
echo =========================================================
echo       Servidor Local de Teste - Mudancas Manu
echo =========================================================
echo.
echo A tentar iniciar o servidor usando Python...
echo.

:: Tenta iniciar com Python 3
python -m http.server 8080
if %errorlevel% equ 0 goto end

:: Tenta iniciar com Python 2 (se o comando for diferente)
python -m SimpleHTTPServer 8080
if %errorlevel% equ 0 goto end

:: Tenta iniciar com Node.js (npx) se o Python falhar
echo.
echo [INFO] Python nao foi detetado ou falhou. A tentar usar Node.js (npx)...
echo.
npx -y http-server -p 8080
if %errorlevel% equ 0 goto end

echo.
echo [ERRO] Nao foi possivel iniciar um servidor local automaticamente.
echo Por favor, certifique-se de que tem o Python ou Node.js instalados,
echo ou abra o ficheiro "index.html" diretamente no seu browser.
echo.

:end
pause
