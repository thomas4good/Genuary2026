# New Day Setup Script

This script helps you quickly create a new day entry for Genuary.

## Usage

1. Copy the `template` folder to `days/dayXX` (replace XX with day number)
2. Update the HTML title and sketch.js theme comment
3. Start coding your daily entry!

## Quick Commands

### PowerShell (run from workspace root):
```powershell
# Create day 02 (replace 02 with desired day number)
Copy-Item -Recurse template days\day02
```

### Manual Steps:
1. Right-click on `template` folder → Copy
2. Right-click on `days` folder → Paste
3. Rename the copied folder to `dayXX`
4. Edit the files to update day number and theme

## Daily Workflow

1. Create new day folder from template
2. Open `index.html` in VS Code
3. Right-click on `index.html` → "Open with Live Server"
4. Edit `sketch.js` and see live updates in browser
5. Save your work and update the main README.md