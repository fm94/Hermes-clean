# Add a shortcut to the current user's Startup folder that launches Hermes Agent
# on login without keeping a console window open. Run once:
#   powershell -ExecutionPolicy Bypass -File .\install-startup.ps1
# Remove it with: powershell -ExecutionPolicy Bypass -File .\install-startup.ps1 -Uninstall
param([switch]$Uninstall)

$repo = Split-Path -Parent $MyInvocation.MyCommand.Path
$startup = [Environment]::GetFolderPath('Startup')
$linkPath = Join-Path $startup 'Hermes Agent.lnk'

if ($Uninstall) {
    if (Test-Path $linkPath) { Remove-Item $linkPath -Force; Write-Host "Removed $linkPath" }
    else { Write-Host "No startup shortcut found at $linkPath" }
    exit 0
}

$shell = New-Object -ComObject WScript.Shell
$shortcut = $shell.CreateShortcut($linkPath)
$shortcut.TargetPath = "$env:SystemRoot\System32\wscript.exe"
$shortcut.Arguments = '"' + (Join-Path $repo 'start-hermes.vbs') + '"'
$shortcut.WorkingDirectory = $repo
$shortcut.Description = 'Start Hermes Agent'
$shortcut.Save()
Write-Host "Created startup shortcut: $linkPath"
Write-Host "Hermes Agent will start automatically at the next login."
