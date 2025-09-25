@echo off
echo Starting Namaa Charity Application...

echo Starting backend server...
cd backend
start cmd /k "npm install && npm start"
timeout /t 5 /nobreak > nul

echo Starting frontend server...
cd ../frontend
start cmd /k "npm install && npm start"

echo Both servers are starting...
echo Close the command windows to stop the servers.
pause
