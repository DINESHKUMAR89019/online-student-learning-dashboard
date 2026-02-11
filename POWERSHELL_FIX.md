# PowerShell Execution Policy Fix

If you get the error: "running scripts is disabled on this system"

## Quick Fix Options

### Option 1: Use Command Prompt (CMD) instead
Open **Command Prompt** (not PowerShell) and run:
```cmd
cd student-dashboard-backend
npm install
npm run dev
```

### Option 2: Change PowerShell Execution Policy (Admin Required)
Run PowerShell **as Administrator**, then:
```powershell
Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Option 3: Bypass for Current Session
In PowerShell:
```powershell
Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process
```

### Option 4: Use Semicolon Instead of && in PowerShell
PowerShell uses `;` not `&&`:
```powershell
cd student-dashboard-backend; npm install
cd student-dashboard-frontend; npm install
```

## Recommended: Use Command Prompt (CMD)
CMD doesn't have execution policy restrictions and works perfectly with npm.
