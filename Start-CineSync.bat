@echo off
title CineSync Watch Party
cd /d "%~dp0"
python launch.py
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo Something went wrong. Press any key to close...
    pause >nul
)
