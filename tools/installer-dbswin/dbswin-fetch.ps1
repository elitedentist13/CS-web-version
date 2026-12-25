# Banana -> DBSWIN: list one patient's films (READ ONLY).
#
# Uses the retrieval functions of Duerr's own dbsExpW.dll (dataexchange.pdf, section 4).
# It never imports, edits or deletes anything in DBSWIN and never opens the database itself.
# The DLL is 32-bit, so this script restarts itself in 32-bit PowerShell when needed.
#
# Output is one line of JSON:
#   { ok, chart_no, count, name_layout, films: [ { id, type, diagnosis, date } ] }
# name_layout says how DBSWIN stores this patient's name:
#   split    = surname / given names
#   fullname = the whole name in both fields
#   other    = films found, but neither layout matches the name supplied
#   unknown  = no films found, so the name could not be checked
#
# Keep this file ASCII-only.

param(
    [Parameter(Mandatory = $true)][string]$ChartNo,
    [Parameter(Mandatory = $true)][string]$BirthDate,   # yyyy-MM-dd
    [string]$LastName = '',
    [string]$FirstName = '',
    [int]$MaxFilms = 500
)

$ErrorActionPreference = 'Stop'

if ([IntPtr]::Size -ne 4) {
    $ps32 = Join-Path $env:WINDIR 'SysWOW64\WindowsPowerShell\v1.0\powershell.exe'
    # Windows PowerShell drops empty arguments, so only pass what was given.
    $pass = @('-NoProfile', '-STA', '-ExecutionPolicy', 'Bypass', '-File', $PSCommandPath)
    foreach ($k in $PSBoundParameters.Keys) { if ([string]$PSBoundParameters[$k]) { $pass += @("-$k", [string]$PSBoundParameters[$k]) } }
    & $ps32 $pass
    exit $LASTEXITCODE
}

function Write-Result($Value, [int]$Code) {
    # \u-escape non-ASCII (diagnosis text) so no console code page can garble it.
    $json = ConvertTo-Json $Value -Compress -Depth 4
    [Console]::Out.WriteLine([regex]::Replace($json, '[^\x00-\x7F]', { param($m) '\u{0:x4}' -f [int][char]$m.Value }))
    exit $Code
}

try {
    # Number alone is never enough: MK003826 and PL003826 are both 003826 in DBSWIN.
    if ($ChartNo -notmatch '^\d{1,15}$') { throw 'ChartNo must be digits only.' }
    $culture = [Globalization.CultureInfo]::InvariantCulture
    $birth = [DateTime]::ParseExact($BirthDate, 'yyyy-MM-dd', $culture).ToString('d.M.yyyy', $culture)

    $duerr = Join-Path ${env:ProgramFiles(x86)} 'Duerr'
    $dll = Join-Path $duerr 'share\dbsExpW.dll'
    if (-not (Test-Path -LiteralPath $dll)) { throw "Not found: $dll" }
    $env:PATH = (Join-Path $duerr 'DBSWIN\bin') + ';' + (Join-Path $duerr 'share') + ';' + $env:PATH

    $source = @'
using System;
using System.Collections.Generic;
using System.Runtime.InteropServices;
using System.Text;
public static class DbswinExport {
    const string Dll = @"__DLL__";
    [DllImport(Dll, CallingConvention = CallingConvention.StdCall, CharSet = CharSet.Ansi, ExactSpelling = true)]
    static extern int FindFirstEx(string no, string first, string last, string birth, byte[] id, byte[] typ, byte[] diag, byte[] date);
    [DllImport(Dll, CallingConvention = CallingConvention.StdCall, ExactSpelling = true)]
    static extern void FindNext(int handle, byte[] id, byte[] typ, byte[] diag, byte[] date);
    [DllImport(Dll, CallingConvention = CallingConvention.StdCall, ExactSpelling = true)]
    static extern void FindClose(int handle);

    static string Text(byte[] b) {
        int n = Array.IndexOf(b, (byte)0);
        return Encoding.Default.GetString(b, 0, n < 0 ? b.Length : n).Trim();
    }

    // Returns rows of id, type, diagnosis, date. code is the handle or Duerr's error code.
    public static List<string[]> Find(string no, string first, string last, string birth, int max, out int code) {
        var rows = new List<string[]>();
        byte[] id = new byte[256], typ = new byte[256], diag = new byte[512], date = new byte[256];
        code = FindFirstEx(no, first, last, birth, id, typ, diag, date);
        if (code <= 0) return rows;
        try {
            while (rows.Count < max && Text(id).Length > 0) {
                rows.Add(new[] { Text(id), Text(typ), Text(diag), Text(date) });
                Array.Clear(id, 0, id.Length); Array.Clear(typ, 0, typ.Length);
                Array.Clear(diag, 0, diag.Length); Array.Clear(date, 0, date.Length);
                FindNext(code, id, typ, diag, date);
            }
        } finally { FindClose(code); }
        return rows;
    }
}
'@
    Add-Type -TypeDefinition $source.Replace('__DLL__', $dll)

    $code = 0
    $rows = [DbswinExport]::Find($ChartNo, '', '', $birth, $MaxFilms, [ref]$code)
    # -11 is Duerr's "image list is empty": a normal answer, not a failure.
    if ($code -le 0 -and $code -ne -11) { throw "DBSWIN lookup failed (code $code)." }

    $layout = 'unknown'
    if ($rows.Count -gt 0 -and $LastName -and $FirstName) {
        $layout = 'other'
        $full = "$LastName $FirstName"
        if ([DbswinExport]::Find($ChartNo, $FirstName, $LastName, $birth, 1, [ref]$code).Count) { $layout = 'split' }
        elseif ([DbswinExport]::Find($ChartNo, $full, $full, $birth, 1, [ref]$code).Count) { $layout = 'fullname' }
    }

    $films = @($rows | ForEach-Object { [ordered]@{ id = $_[0]; type = $_[1]; diagnosis = $_[2]; date = $_[3] } })
    Write-Result ([ordered]@{ ok = $true; chart_no = $ChartNo; count = $films.Count; name_layout = $layout; films = $films }) 0
}
catch {
    Write-Result ([ordered]@{ ok = $false; error = $_.Exception.Message }) 1
}
