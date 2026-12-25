# tools/installer-dbswin/dbswin-bridge.ps1
# Joyful Smile / Banana -- standalone bridge to Duerr DBSWIN.
#
# Banana opens a csdbswin:// link, Windows starts this script once for that
# click, and it exits again. No port and no background process, so Chrome's
# local-network block does not apply.
#
# Independent of csxray:// and xray-local-launcher.ps1: own folder, own
# protocol. It never reads, writes or stops anything that belongs to the
# other X-ray bridges.
#
# Patient handoff follows Duerr's own specification (dataexchange.pdf in the
# DBSWIN folder, section 1): one text file holding one line,
#   LAST;FIRST;D.M.YYYY;CARDNO;TOWN;STREET;PHONE;TITLE;SEX;POSTCODE;
# DBSWIN watches the path stored as PatDataImportFile in ldbs.ini.
# The DBSWIN database is never opened from here.
#
# Usage:
#   powershell -File dbswin-bridge.ps1 -SelfTest
#   powershell -File dbswin-bridge.ps1 -Send -DryRun -Query "patient_no=MK001764&patient_name=...&dob=1990-03-05&sex=M"
#   powershell -File dbswin-bridge.ps1 -Send -Query "..."
#   powershell -File dbswin-bridge.ps1 -Url "csdbswin://patient?patient_no=..."   (what the link runs)
#
# Keep this file ASCII-only: Windows PowerShell 5.1 reads it in the PC's
# ANSI code page (950 here).

param(
    [Parameter(Position = 0)][string]$Url = "",
    [switch]$SelfTest,
    [switch]$Send,
    [switch]$DryRun,
    [string]$Query = ""
)

$ErrorActionPreference = "Stop"

$ChartDigits = 6       # DBSWIN cards here are stored as 001764
$MaxChartLength = 15   # PatKNR limit in the Duerr specification
$MaxNameLength = 48

# ---------------------------------------------------------------- patient --

function Convert-DbswinChartNo([string]$Value) {
    # MK001764 / PL001764 / 1764 -> 001764. Banana already sends the bare
    # number (clinicNoNumbersOnly); this is the second line of defence.
    $m = [regex]::Match($Value, '[0-9]+')
    if (-not $m.Success) { return "" }
    return $m.Value.PadLeft($ChartDigits, '0')
}

function Convert-DbswinText([string]$Value) {
    # A semicolon or line break would shift every later field, and non-ASCII
    # text is garbled by the ANSI import, so neither may reach the file.
    if ([string]::IsNullOrWhiteSpace($Value)) { return "" }
    # Quotes and backslashes go too: names are passed to dbswin-fetch.ps1.
    $clean = [regex]::Replace($Value, "[^A-Za-z0-9 .,'/()-]", ' ')
    return ([regex]::Replace($clean, '\s+', ' ')).Trim(' ', '-')
}

function Split-DbswinName([string]$FullName) {
    # Banana stores names surname first: "Chan Tai Man" -> Chan / Tai Man.
    $s = Convert-DbswinText $FullName
    $out = @{ last = ""; first = "" }
    if (-not $s) { return $out }
    if ($s.Contains(",")) {
        $parts = $s -split ",", 2
    } else {
        $parts = $s -split " ", 2
    }
    $out.last = $parts[0].Trim()
    if ($parts.Count -gt 1) { $out.first = $parts[1].Replace(",", " ").Trim() }
    return $out
}

function Convert-DbswinBirthDate([string]$Value) {
    # Exact formats only. A guessed day/month would create a wrong record.
    $formats = [string[]]@("yyyy-MM-dd", "yyyy/M/d", "d/M/yyyy", "d-M-yyyy", "d.M.yyyy")
    $text = ([string]$Value).Trim()
    if ($text -match '^(\d{4}-\d{2}-\d{2})T') { $text = $Matches[1] }
    $dt = [DateTime]::MinValue
    $ok = [DateTime]::TryParseExact($text, $formats, [Globalization.CultureInfo]::InvariantCulture,
        [Globalization.DateTimeStyles]::None, [ref]$dt)
    if (-not $ok -or $dt.Year -lt 1900 -or $dt.Date -gt (Get-Date).Date) { return "" }
    return ("{0}.{1}.{2}" -f $dt.Day, $dt.Month, $dt.Year)
}

function Convert-DbswinSex([string]$Value) {
    if ($Value -match '^\s*[mM]') { return "m" }
    if ($Value -match '^\s*[fF]') { return "f" }
    return ""
}

function New-DbswinImport($Patient, [string]$Layout = "fullname") {
    # fullname = whole name in both fields (clinic's choice for new records)
    # split    = surname / given names (many older records)
    $chart = Convert-DbswinChartNo ([string]$Patient["patient_no"])
    $name = Split-DbswinName ([string]$Patient["patient_name"])
    $birth = Convert-DbswinBirthDate ([string]$Patient["dob"])
    $phone = [regex]::Replace([string]$Patient["phone"], '[^0-9+ ]', '').Trim()

    $missing = @()
    if (-not $chart) { $missing += "chart number" }
    if (-not $name.last -or -not $name.first) { $missing += "English surname and given name" }
    if (-not $birth) { $missing += "valid date of birth" }
    if ($missing.Count -gt 0) {
        return @{ ok = $false; error = "DBSWIN needs: " + ($missing -join ", ") + "." }
    }
    if ($chart.Length -gt $MaxChartLength) {
        return @{ ok = $false; error = "Chart number is longer than DBSWIN allows." }
    }
    $last = $name.last
    $first = $name.first
    if ($Layout -ne "split") {
        $last = "$($name.last) $($name.first)"
        $first = $last
    }
    if ($last.Length -gt $MaxNameLength -or $first.Length -gt $MaxNameLength) {
        return @{ ok = $false; error = "Name is longer than DBSWIN allows." }
    }

    $fields = @($last, $first, $birth, $chart, "", "", $phone, "",
        (Convert-DbswinSex ([string]$Patient["sex"])), "")
    $iso = [DateTime]::ParseExact($birth, "d.M.yyyy", [Globalization.CultureInfo]::InvariantCulture).ToString("yyyy-MM-dd")
    return @{ ok = $true; chart_no = $chart; birth_iso = $iso; last = $name.last; given = $name.first
        line = (($fields -join ";") + ";") }
}

# ----------------------------------------------------------------- DBSWIN --

function Get-DbswinExe {
    foreach ($key in @("HKLM:\SOFTWARE\WOW6432Node\Duerr\DBSWIN", "HKLM:\SOFTWARE\Duerr\DBSWIN")) {
        $prop = Get-ItemProperty -Path $key -ErrorAction SilentlyContinue
        if ($prop -and $prop.BasePath) {
            $exe = Join-Path ([string]$prop.BasePath) "bin\DBSWIN.exe"
            if (Test-Path -LiteralPath $exe) { return $exe }
        }
    }
    $fallback = "C:\Program Files (x86)\Duerr\DBSWIN\bin\DBSWIN.exe"
    if (Test-Path -LiteralPath $fallback) { return $fallback }
    return ""
}

function Get-IniValue([string[]]$Lines, [string]$Section, [string]$Name) {
    $current = ""
    foreach ($line in $Lines) {
        if ($line -match '^\s*\[(.+?)\]') { $current = $Matches[1]; continue }
        if ($current -ne $Section) { continue }
        if ($line -match ('^\s*' + [regex]::Escape($Name) + '\s*=(.*)$')) { return $Matches[1].Trim() }
    }
    return ""
}

function Get-DbswinImportSettings {
    # Read-only. Follows whatever path DBSWIN itself is configured to watch.
    $ini = Join-Path $env:ProgramData "Duerr\Config\ldbs.ini"
    $lines = @()
    if (Test-Path -LiteralPath $ini) { $lines = [IO.File]::ReadAllLines($ini, [Text.Encoding]::Default) }
    return @{
        path   = (Get-IniValue $lines "Patient" "PatDataImportFile")
        silent = ((Get-IniValue $lines "Patient" "PatImportSilent") -eq "1")
        button = ((Get-IniValue $lines "Patient" "ShowPatImportButton") -eq "1")
    }
}

function Write-DbswinImportFile([string]$Path, [string]$Line) {
    # Written beside the target and moved in, so DBSWIN never sees half a line.
    $temp = $Path + "." + [guid]::NewGuid().ToString("N") + ".tmp"
    try {
        [IO.File]::WriteAllText($temp, $Line + "`r`n", [Text.Encoding]::ASCII)
        Move-Item -LiteralPath $temp -Destination $Path -Force
    } finally {
        if (Test-Path -LiteralPath $temp) { Remove-Item -LiteralPath $temp -Force }
    }
}

function Invoke-DbswinFetch($Import) {
    # Read-only lookup in its own 32-bit process, so a fault in Duerr's DLL
    # cannot take the bridge down.
    $script = Join-Path $PSScriptRoot "dbswin-fetch.ps1"
    if (-not (Test-Path -LiteralPath $script)) { return [pscustomobject]@{ ok = $false; error = "dbswin-fetch.ps1 is missing." } }
    $ps32 = Join-Path $env:WINDIR "SysWOW64\WindowsPowerShell\v1.0\powershell.exe"
    $list = @("-NoProfile", "-STA", "-ExecutionPolicy", "Bypass", "-File", $script,
        "-ChartNo", $Import.chart_no, "-BirthDate", $Import.birth_iso, "-LastName", $Import.last, "-FirstName", $Import.given)
    try { return ((& $ps32 $list) -join "") | ConvertFrom-Json }
    catch { return [pscustomobject]@{ ok = $false; error = "DBSWIN lookup gave no usable answer." } }
}

function Initialize-DbswinWindow {
    if (-not ("DbswinWindow" -as [type])) {
        Add-Type -TypeDefinition @"
using System;
using System.Runtime.InteropServices;
using System.Text;
public static class DbswinWindow {
    delegate bool EnumProc(IntPtr h, IntPtr l);
    [DllImport("user32.dll")] static extern bool EnumWindows(EnumProc p, IntPtr l);
    [DllImport("user32.dll")] static extern uint GetWindowThreadProcessId(IntPtr h, out uint pid);
    [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern int GetClassName(IntPtr h, StringBuilder s, int n);
    [DllImport("user32.dll")] static extern bool IsIconic(IntPtr h);
    [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr h);
    [DllImport("user32.dll")] static extern bool ShowWindowAsync(IntPtr h, int cmd);
    [DllImport("user32.dll")] static extern IntPtr GetLastActivePopup(IntPtr h);
    [DllImport("user32.dll")] static extern IntPtr GetForegroundWindow();
    [DllImport("user32.dll")] static extern bool SetForegroundWindow(IntPtr h);
    [DllImport("user32.dll")] static extern bool BringWindowToTop(IntPtr h);
    [DllImport("user32.dll")] static extern bool AttachThreadInput(uint a, uint b, bool on);
    [DllImport("user32.dll")] static extern void keybd_event(byte key, byte scan, uint flags, UIntPtr extra);
    [DllImport("kernel32.dll")] static extern uint GetCurrentThreadId();

    static uint Owner(IntPtr h) { uint p; GetWindowThreadProcessId(h, out p); return p; }

    public static bool HasWindow(uint pid, string cls) {
        bool found = false;
        EnumWindows((h, l) => {
            if (Owner(h) != pid || !IsWindowVisible(h)) return true;
            var c = new StringBuilder(128);
            GetClassName(h, c, 128);
            if (c.ToString() == cls) found = true;
            return !found;
        }, IntPtr.Zero);
        return found;
    }

    public static bool Show(uint pid) {
        IntPtr app = IntPtr.Zero, form = IntPtr.Zero;
        EnumWindows((h, l) => {
            if (Owner(h) != pid) return true;
            var c = new StringBuilder(128);
            GetClassName(h, c, 128);
            if (c.ToString() == "TApplication") app = h;
            if (c.ToString() == "TDbsMainForm") form = h;
            return true;
        }, IntPtr.Zero);
        if (form == IntPtr.Zero) return false;
        // Delphi programs minimize through the hidden TApplication window.
        foreach (IntPtr h in new[] { app, form })
            if (h != IntPtr.Zero && IsIconic(h)) { ShowWindowAsync(h, 9); System.Threading.Thread.Sleep(300); }
        IntPtr target = app == IntPtr.Zero ? form : GetLastActivePopup(app);
        if (target == IntPtr.Zero || target == app) target = form;
        // Windows only lets the active program hand over the front position,
        // so join its input queue for the moment of the switch.
        uint other, me = GetCurrentThreadId();
        uint front = GetWindowThreadProcessId(GetForegroundWindow(), out other);
        bool joined = front != 0 && front != me && AttachThreadInput(me, front, true);
        try {
            // Windows refuses the switch unless this process made the last
            // input, so tap 0xE8, a key code no program or keyboard uses.
            keybd_event(0xE8, 0, 0, UIntPtr.Zero);
            keybd_event(0xE8, 0, 2, UIntPtr.Zero);
            BringWindowToTop(target);
            SetForegroundWindow(target);
        }
        finally { if (joined) AttachThreadInput(me, front, false); }
        System.Threading.Thread.Sleep(150);
        return Owner(GetForegroundWindow()) == pid;
    }
}
"@
    }
}

function Show-DbswinWindow {
    # Brings DBSWIN (or the dialog it is showing) in front of the browser.
    Initialize-DbswinWindow
    $proc = Get-Process -Name "DBSWIN" -ErrorAction SilentlyContinue | Select-Object -First 1
    if (-not $proc) { return $false }
    return [DbswinWindow]::Show([uint32]$proc.Id)
}

function Test-DbswinWindow([string[]]$Classes) {
    Initialize-DbswinWindow
    foreach ($proc in @(Get-Process -Name "DBSWIN" -ErrorAction SilentlyContinue)) {
        foreach ($cls in $Classes) { if ([DbswinWindow]::HasWindow([uint32]$proc.Id, $cls)) { return $true } }
    }
    return $false
}

function Send-DbswinPatient($Patient, [bool]$IsDryRun) {
    $import = New-DbswinImport $Patient
    if (-not $import.ok) { return [ordered]@{ ok = $false; error = $import.error } }

    $exe = Get-DbswinExe
    if (-not $exe) { return [ordered]@{ ok = $false; error = "DBSWIN is not installed on this PC." } }
    $settings = Get-DbswinImportSettings
    if (-not $settings.path) {
        return [ordered]@{ ok = $false; error = "DBSWIN has no patient import file set (Config > Modules > Patient > Patient import)." }
    }
    $running = [bool](Get-Process -Name "DBSWIN" -ErrorAction SilentlyContinue)

    # Match the name style DBSWIN already holds, or it stops on "Data conflict".
    # Only possible for patients with films; everyone else gets the default.
    $found = Invoke-DbswinFetch $import
    $layout = "fullname"
    # name_layout=split is staff choosing Retry on our conflict message.
    $asked = ([string]$Patient["name_layout"] -eq "split")
    if (($found.ok -and $found.name_layout -eq "split") -or ($asked -and $found.name_layout -ne "fullname")) {
        $layout = "split"
        $import = New-DbswinImport $Patient "split"
    }

    $result = [ordered]@{
        ok = $true
        dry_run = $IsDryRun
        chart_no = $import.chart_no
        name_layout = $layout
        name_check = $(if ($found.ok) { [string]$found.name_layout } else { "failed" })
        import_file = $settings.path
        silent_import = $settings.silent
        dbswin_was_running = $running
    }
    if ($IsDryRun) {
        $result.line = $import.line
        return $result
    }
    Write-DbswinImportFile $settings.path $import.line
    if (-not $running) {
        Start-Process -FilePath $exe -WorkingDirectory (Split-Path -Parent $exe) | Out-Null
    }
    # Wait for DBSWIN to take the file, so it comes up already on this patient.
    # A cold start gets longer: it has to load and staff may have to log in.
    $limit = $(if ($running) { 6000 } else { 90000 })
    $wait = [Diagnostics.Stopwatch]::StartNew()
    while ((Test-Path -LiteralPath $settings.path) -and $wait.ElapsedMilliseconds -lt $limit) { Start-Sleep -Milliseconds 100 }
    $result.picked_up = -not (Test-Path -LiteralPath $settings.path)
    Start-Sleep -Milliseconds 300
    try { $result.in_front = [bool](Show-DbswinWindow) } catch { $result.in_front = $false }
    return $result
}

# ------------------------------------------------------------------- link --

function Convert-QueryString([string]$Text) {
    $out = @{}
    foreach ($part in ($Text.TrimStart("?") -split "&")) {
        if (-not $part) { continue }
        $kv = $part -split "=", 2
        $value = if ($kv.Count -gt 1) { $kv[1] } else { "" }
        $out[[Uri]::UnescapeDataString($kv[0].Replace("+", " "))] = [Uri]::UnescapeDataString($value.Replace("+", " "))
    }
    return $out
}

function Convert-DbswinUrl([string]$Raw) {
    # csdbswin://patient?patient_no=...  Returns the query, or $null.
    if ($Raw.Trim().Trim('"') -match '^(?i)csdbswin:(?://)?patient/?\?(.+)$') { return $Matches[1] }
    return $null
}

function Write-BridgeLog([string]$Text) {
    # Outcome only: no names, numbers or birth dates.
    try {
        $line = (Get-Date -Format "yyyy-MM-dd HH:mm:ss") + " " + $Text
        Add-Content -LiteralPath (Join-Path $env:TEMP "csdbswin-last.log") -Value $line -Encoding ASCII
    } catch {}
}

function Show-BridgeMessage([string]$Text, [string]$Buttons = "OK") {
    # Topmost but separate from DBSWIN, so staff can still use DBSWIN behind it.
    Add-Type -AssemblyName System.Windows.Forms
    $owner = New-Object Windows.Forms.Form -Property @{ TopMost = $true }
    try { return [string][Windows.Forms.MessageBox]::Show($owner, $Text, "Banana - DBSWIN", $Buttons, "Warning") }
    finally { $owner.Dispose() }
}

function Invoke-DbswinLink([string]$Raw) {
    $dialogs = @("TDataconflictForm", "TMessageForm")
    $query = Convert-DbswinUrl $Raw
    if (-not $query) {
        Write-BridgeLog "ERROR bad link"
        Show-BridgeMessage "This DBSWIN link was not understood. Refresh Banana and try again." | Out-Null
        return 1
    }
    $mutex = New-Object Threading.Mutex($false, "Local\BananaDbswinBridge")
    $mine = $false
    try {
        try { $mine = $mutex.WaitOne(500) } catch [Threading.AbandonedMutexException] { $mine = $true }
        if (-not $mine) {
            Write-BridgeLog "BUSY"
            Show-BridgeMessage "The previous DBSWIN patient is still being opened. Close any DBSWIN message first, then click the button again." | Out-Null
            return 1
        }
        # An open dialog would hold this patient back and drop it in later.
        if (Test-DbswinWindow $dialogs) {
            Write-BridgeLog "BLOCKED dialog open"
            Show-DbswinWindow | Out-Null
            Show-BridgeMessage "DBSWIN has a message open. Close it first, then click the DBSWIN button in Banana again." | Out-Null
            return 1
        }
        $patient = Convert-QueryString $query
        $patient["name_layout"] = ""
        while ($true) {
            $sent = Send-DbswinPatient $patient $false
            if (-not $sent.ok) {
                Write-BridgeLog "ERROR not sent"
                Show-BridgeMessage $sent.error | Out-Null
                return 1
            }
            Write-BridgeLog ("SENT layout=$($sent.name_layout) check=$($sent.name_check) picked_up=$($sent.picked_up) in_front=$($sent.in_front)")
            if (-not $sent.picked_up) {
                Show-BridgeMessage "DBSWIN has not opened the patient yet. Check that DBSWIN is open and logged in, then click the button in Banana again." | Out-Null
                return 1
            }
            $wait = [Diagnostics.Stopwatch]::StartNew()
            $conflict = $false
            while (-not $conflict -and $wait.ElapsedMilliseconds -lt 2500) {
                $conflict = Test-DbswinWindow @("TDataconflictForm")
                if (-not $conflict) { Start-Sleep -Milliseconds 150 }
            }
            if (-not $conflict) { return 0 }
            Write-BridgeLog "CONFLICT layout=$($sent.name_layout)"
            Show-DbswinWindow | Out-Null
            if ($sent.name_layout -eq "split") {
                Show-BridgeMessage "DBSWIN already has a different record for chart number $($sent.chart_no). Press Cancel in DBSWIN, then compare the name and date of birth with Banana. Do not press 'Insert new patient' unless you are sure." | Out-Null
                return 1
            }
            $text = "DBSWIN already has a record for chart number $($sent.chart_no), or for this name.`r`n`r`n" +
                "If it is the same patient with the name split into surname and first name:`r`n" +
                "  1. Press Cancel in DBSWIN (and OK on its next message).`r`n" +
                "  2. Press Retry here. The patient is sent again with the name split.`r`n`r`n" +
                "If it is a different patient, press Cancel in both.`r`n`r`n" +
                # Traditional Chinese, escaped to keep this file ASCII-only.
                [regex]::Unescape("DBSWIN \u5df2\u6709\u6b64\u7de8\u865f\u6216\u59d3\u540d\u7684\u7d00\u9304\u3002\u5982\u662f\u540c\u4e00\u75c5\u4eba\uff0c\u53ea\u662f\u59d3\u540d\u5206\u70ba\u5169\u6b04\uff1a\r\n" +
                    "  1. \u5728 DBSWIN \u6309 Cancel\uff0c\u4e0b\u4e00\u500b\u8a0a\u606f\u6309 OK\u3002\r\n" +
                    "  2. \u5728\u6b64\u6309\u300c\u91cd\u8a66\u300d\uff0c\u6703\u4ee5\u5206\u958b\u59d3\u540d\u518d\u50b3\u9001\u3002\r\n" +
                    "\u5982\u662f\u4e0d\u540c\u75c5\u4eba\uff0c\u5169\u908a\u90fd\u6309\u53d6\u6d88\u3002")
            do {
                if ((Show-BridgeMessage $text "RetryCancel") -ne "Retry") { return 1 }
                Start-Sleep -Milliseconds 300
            } while (Test-DbswinWindow $dialogs)
            $patient["name_layout"] = "split"
        }
    } catch {
        Write-BridgeLog ("ERROR " + $_.Exception.GetType().Name)
        Show-BridgeMessage ("Could not open the patient in DBSWIN.`r`n`r`n" + $_.Exception.Message) | Out-Null
        return 1
    } finally {
        if ($mine) { $mutex.ReleaseMutex() }
        $mutex.Dispose()
    }
}

# -------------------------------------------------------------- self-test --

function Invoke-SelfTest {
    # Never starts DBSWIN and never writes to its real import path.
    $script:pass = 0
    $script:fail = 0
    function Check($Label, $Expected, $Actual) {
        if ([string]$Expected -ceq [string]$Actual) { $script:pass++; Write-Host "  [PASS] $Label" }
        else { $script:fail++; Write-Host "  [FAIL] $Label -- expected [$Expected] got [$Actual]" }
    }
    $base = @{ patient_no = "MK001764"; patient_name = "Test Ka Kit"; dob = "1990-03-05"; sex = "Male"; phone = "9123-4567" }
    function With($Changes) { $p = $base.Clone(); foreach ($k in $Changes.Keys) { $p[$k] = $Changes[$k] }; return $p }

    foreach ($pair in @(@("MK001764", "001764"), @("pl001764", "001764"), @("TKO003826", "003826"),
            @("001764", "001764"), @("1764", "001764"), @("MK-001764", "001764"), @("MK", ""), @("", ""))) {
        Check "chart '$($pair[0])'" $pair[1] (Convert-DbswinChartNo $pair[0])
    }
    foreach ($pair in @(@("1990-03-05", "5.3.1990"), @("05/03/1990", "5.3.1990"), @("1990-03-05T00:00:00", "5.3.1990"),
            @("1990-13-05", ""), @("2999-01-01", ""), @("", ""))) {
        Check "birth '$($pair[0])'" $pair[1] (Convert-DbswinBirthDate $pair[0])
    }

    Check "full name in both fields" "Test Ka Kit;Test Ka Kit;5.3.1990;001764;;;91234567;;m;;" (New-DbswinImport $base).line
    Check "split name" "Test;Ka Kit;5.3.1990;001764;;;91234567;;m;;" (New-DbswinImport $base "split").line
    Check "comma name" "Test Ka Kit;Test Ka Kit;5.3.1990;001764;;;91234567;;m;;" (New-DbswinImport (With @{ patient_name = "Test, Ka Kit" })).line
    Check "lookup birth date" "1990-03-05" (New-DbswinImport $base).birth_iso
    Check "quotes and switches removed" "Test FilmId x" (Convert-DbswinText '-Test" \FilmId "x\')
    Check "female" "f" (Convert-DbswinSex "Female")
    Check "unknown sex" "" (Convert-DbswinSex "")
    $evil = (New-DbswinImport (With @{ patient_name = "Test Ka;Kit`r`nX;Y" }) "split").line
    Check "injected separators removed" "Test;Ka Kit X Y;5.3.1990;001764;;;91234567;;m;;" $evil
    $cjk = [string][char]0x5F35 + [char]0x5BB6
    Check "Chinese removed" "Test;Ka Kit;5.3.1990;001764;;;91234567;;m;;" (New-DbswinImport (With @{ patient_name = "Test Ka Kit $cjk" }) "split").line
    foreach ($bad in @(@{ patient_name = $cjk }, @{ patient_name = "Test" }, @{ dob = "" }, @{ patient_no = "MK" }, @{ patient_no = "1234567890123456" })) {
        Check "rejected: $(@($bad.Keys)[0])" "False" (New-DbswinImport (With $bad)).ok
    }

    $q = Convert-QueryString "patient_no=MK001764&patient_name=Test%20Ka+Kit"
    Check "query decoding" "Test Ka Kit" $q["patient_name"]
    $ini = @("[Setup]", "PatDataImportFile=wrong", "[Patient]", ";PatImportSilent=0", "PatImportSilent=1", "PatDataImportFile=C:\x\patimport.txt")
    Check "ini reads the right section" "C:\x\patimport.txt" (Get-IniValue $ini "Patient" "PatDataImportFile")
    Check "ini skips comments" "1" (Get-IniValue $ini "Patient" "PatImportSilent")

    $dir = Join-Path $env:TEMP ("dbswin-selftest-" + [guid]::NewGuid().ToString("N"))
    New-Item -ItemType Directory -Path $dir | Out-Null
    try {
        $file = Join-Path $dir "patimport.txt"
        Write-DbswinImportFile $file "first;"
        Write-DbswinImportFile $file "second;"
        Check "file replaced" "second;`r`n" ([IO.File]::ReadAllText($file))
        Check "no temp files left" 1 (@(Get-ChildItem -LiteralPath $dir).Count)
    } finally { Remove-Item -LiteralPath $dir -Recurse -Force }

    Check "link" "patient_no=1&patient_name=Test%20Ka" (Convert-DbswinUrl "csdbswin://patient?patient_no=1&patient_name=Test%20Ka")
    Check "link with slash" "patient_no=1" (Convert-DbswinUrl "csdbswin://patient/?patient_no=1")
    foreach ($bad in @("", "csdbswin://patient", "csdbswin://other?patient_no=1", "csxray://open/ezdenti?patient_no=1", "https://example.com/?csdbswin://patient?x=1")) {
        Check "link refused '$bad'" "" (Convert-DbswinUrl $bad)
    }
    Initialize-DbswinWindow
    Check "window helper loads" "True" ([bool]("DbswinWindow" -as [type]))

    Write-Host "Self-test: $script:pass passed, $script:fail failed"
    exit $(if ($script:fail -gt 0) { 1 } else { 0 })
}

if ($SelfTest) { Invoke-SelfTest }
if ($Send) {
    $sent = Send-DbswinPatient (Convert-QueryString $Query) ([bool]$DryRun)
    $sent | ConvertTo-Json -Compress
    exit $(if ($sent.ok) { 0 } else { 1 })
}
exit (Invoke-DbswinLink $Url)
