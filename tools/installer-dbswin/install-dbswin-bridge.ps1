# Installs or removes the csdbswin:// link for this Windows account.
#
# Copies the bridge to C:\BananaBridge-DBSWIN and registers csdbswin:// under
# HKCU. No administrator rights, no startup entry, no port. Does not touch
# csxray:// or any other BananaBridge folder.
#
# Keep this file ASCII-only.

param([switch]$Uninstall)

$ErrorActionPreference = "Stop"
$InstallPath = "C:\BananaBridge-DBSWIN"
$Files = @("dbswin-bridge.ps1", "dbswin-fetch.ps1")
$Key = "HKCU:\Software\Classes\csdbswin"
$Bridge = Join-Path $InstallPath "dbswin-bridge.ps1"
$PowerShell = Join-Path $env:WINDIR "System32\WindowsPowerShell\v1.0\powershell.exe"

if ($Uninstall) {
    $current = [string](Get-ItemProperty "$Key\shell\open\command" -ErrorAction SilentlyContinue).'(default)'
    if ($current -like "*$InstallPath*") {
        Remove-Item -LiteralPath $Key -Recurse -Force
        Write-Host "Removed the csdbswin:// link."
    } else { Write-Host "No csdbswin:// link from this installer was found." }
    foreach ($name in $Files) {
        $file = Join-Path $InstallPath $name
        if (Test-Path -LiteralPath $file) { Remove-Item -LiteralPath $file -Force }
    }
    if ((Test-Path -LiteralPath $InstallPath) -and -not (Get-ChildItem -LiteralPath $InstallPath -Force)) {
        Remove-Item -LiteralPath $InstallPath -Force
    }
    Write-Host "Done. DBSWIN and its patients were not changed."
    exit 0
}

New-Item -ItemType Directory -Path $InstallPath -Force | Out-Null
foreach ($name in $Files) {
    Copy-Item -LiteralPath (Join-Path $PSScriptRoot $name) -Destination (Join-Path $InstallPath $name) -Force
}
& $PowerShell -NoProfile -ExecutionPolicy Bypass -File $Bridge -SelfTest | Out-Null
if ($LASTEXITCODE -ne 0) {
    Write-Host "Self-test failed. The csdbswin:// link was NOT registered."
    exit 1
}
New-Item -Path "$Key\shell\open\command" -Force | Out-Null
Set-ItemProperty -Path $Key -Name "(default)" -Value "URL:Joyful Smile DBSWIN Bridge"
Set-ItemProperty -Path $Key -Name "URL Protocol" -Value ""
Set-ItemProperty -Path "$Key\shell\open\command" -Name "(default)" -Value "`"$PowerShell`" -NoProfile -STA -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$Bridge`" -Url `"%1`""
Write-Host "Installed for Windows account: $env:USERNAME"
Write-Host "In Banana, open a patient's X-ray tab and click DBSWIN."

if (-not (Test-Path "C:\Program Files (x86)\Duerr\DBSWIN\bin\DBSWIN.exe")) {
    Write-Host "NOTE: DBSWIN was not found in its usual folder on this PC."
}
$ini = Join-Path $env:ProgramData "Duerr\Config\ldbs.ini"
if (-not (Test-Path -LiteralPath $ini) -or -not (Select-String -LiteralPath $ini -Pattern '^\s*PatDataImportFile\s*=\s*\S' -Quiet)) {
    Write-Host "NOTE: DBSWIN has no patient import file set. In DBSWIN: Config > Modules > Patient > Patient import."
}
exit 0