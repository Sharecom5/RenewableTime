#!/bin/bash
echo "Initializing Git repository..."
git init
git add .
git commit -m "Initial commit of Renewable Time news portal"
git branch -M main
git remote add origin https://github.com/Sharecom5/RenewableTime.git
git push -u origin main
echo "Done! Code pushed to GitHub."
read -p "Press Enter to exit..."
