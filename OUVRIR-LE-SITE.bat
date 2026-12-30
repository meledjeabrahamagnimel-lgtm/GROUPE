@echo off
rem Laragon doit etre ouvert pour la base de donnees.
cd /d "%~dp0"
start "" http://127.0.0.1:8007
php artisan serve --host=127.0.0.1 --port=8007
pause
