@echo off
rem Build the upload archive for the GPU server (double-click or run scripts\pack.bat).
rem Output: operation-web.tar.gz in the folder above the project
rem (node_modules, dist, design and .claude are excluded).
setlocal
set "PROJECT=%~dp0.."
for %%I in ("%PROJECT%") do set "PROJECT=%%~fI"
for %%I in ("%PROJECT%\..") do set "PARENT=%%~fI"
for %%I in ("%PROJECT%") do set "NAME=%%~nxI"

pushd "%PARENT%"
tar -czf operation-web.tar.gz --exclude=node_modules --exclude=dist --exclude=design --exclude=.claude "%NAME%"
popd

echo.
echo Created: %PARENT%\operation-web.tar.gz
echo Upload it to ~/mutuus-code on the server, then run: bash deploy.sh
pause
