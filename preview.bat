@echo off
echo Iniciando servidor local em http://localhost:8000/rancho-caipira/index.html
start "" "http://localhost:8000/rancho-caipira/index.html"
python -m http.server 8000