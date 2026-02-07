@echo off
echo Initializing Git repository...
git init
git add .
git commit -m "Initial commit of Renewable Time news portal"
git branch -M main
git remote add origin https://github.com/Sharecom5/RenewableTime.git
git push -u origin main
echo.
echo Done! If you see errors above about 'git' not being recognized, please install Git from https://git-scm.com/downloads
pause
