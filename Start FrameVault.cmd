@echo off
cd /d "%~dp0"
echo Open http://127.0.0.1:5198/ in your browser
python -m http.server 5198 --bind 127.0.0.1
pause
