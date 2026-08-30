@echo off
title Android C2 Server
cd /d %~dp0
where python >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Python nahi mila. Pehle Python install karein.
    pause
    exit /b 1
)
python server.py
pause
