#Requires -Version 5.1
<#
Purpose: Installing this kit's skill folders into the OpenCode skills directory, safely and idempotently.
Responsibility: Comparing the kit's skills/ folders with the destination and listing new, changed, and obsolete files; writing them only when -Apply is passed; warning (never modifying) when a project's AGENTS.md is missing an up-to-date kit version.
Side effects: With -Apply, creates or updates files inside the kit's own skill folders at the destination and removes files there that the kit no longer ships; with -ProjectPath, reads the project's AGENTS.md but never writes it. Without -Apply nothing is written (preview only).
#>
[CmdletBinding()]
param(
  [switch]$Apply,
  [string]$ProjectPath
)

$ErrorActionPreference = 'Stop'

# --- Locate the kit (this script lives at the kit root, next to skills/ and VERSION) ---
$kitRoot = $PSScriptRoot
$skillsSource = Join-Path $kitRoot 'skills'
$versionPath = Join-Path $kitRoot 'VERSION'

if (-not (Test-Path -LiteralPath $skillsSource -PathType Container)) {
  Write-Error "skills folder not found at '$skillsSource'. Run this script from the extracted kit root."
  exit 1
}

# --- Kit version (used only for the AGENTS.md freshness warning) ---
$kitVersion = $null
if (Test-Path -LiteralPath $versionPath -PathType Leaf) {
  $kitVersion = (Get-Content -LiteralPath $versionPath -TotalCount 1).Trim()
}

# --- Destination: project-local with -ProjectPath, otherwise the global OpenCode skills folder ---
$projectResolved = $null
if ($ProjectPath) {
  if (-not (Test-Path -LiteralPath $ProjectPath -PathType Container)) {
    Write-Error "ProjectPath '$ProjectPath' does not exist or is not a folder."
    exit 1
  }
  $projectResolved = (Resolve-Path -LiteralPath $ProjectPath).Path
  $destination = Join-Path $projectResolved '.opencode\skills'
} else {
  $destination = Join-Path $env:USERPROFILE '.config\opencode\skills'
}

$kitIds = Get-ChildItem -LiteralPath $skillsSource -Directory | Sort-Object Name | Select-Object -ExpandProperty Name

# --- Compare the kit's skill folders with the destination ---
$newFiles = @()
$changedFiles = @()
$obsoleteFiles = @()
$unchangedCount = 0
$destinationExists = Test-Path -LiteralPath $destination -PathType Container

foreach ($id in $kitIds) {
  $srcDir = Join-Path $skillsSource $id
  $dstDir = Join-Path $destination $id
  $seen = @{}

  Get-ChildItem -LiteralPath $srcDir -Recurse -File | ForEach-Object {
    $rel = $_.FullName.Substring($srcDir.Length).TrimStart('\', '/')
    $seen[$rel] = $true
    $target = Join-Path $dstDir $rel
    if (-not (Test-Path -LiteralPath $target -PathType Leaf)) {
      $newFiles += [pscustomobject]@{ Rel = "$id\$rel"; Source = $_.FullName; Target = $target }
    } elseif ((Get-FileHash -Algorithm SHA256 -LiteralPath $_.FullName).Hash -ne (Get-FileHash -Algorithm SHA256 -LiteralPath $target).Hash) {
      $changedFiles += [pscustomobject]@{ Rel = "$id\$rel"; Source = $_.FullName; Target = $target }
    } else {
      $unchangedCount++
    }
  }

  if (Test-Path -LiteralPath $dstDir -PathType Container) {
    Get-ChildItem -LiteralPath $dstDir -Recurse -File | ForEach-Object {
      $rel = $_.FullName.Substring($dstDir.Length).TrimStart('\', '/')
      if (-not $seen.ContainsKey($rel)) {
        $obsoleteFiles += [pscustomobject]@{ Rel = "$id\$rel"; Target = $_.FullName }
      }
    }
  }
}

# --- Non-kit folders at the destination are never touched ---
$kept = @()
if ($destinationExists) {
  $kept = Get-ChildItem -LiteralPath $destination -Directory | Where-Object { $kitIds -notcontains $_.Name } | Sort-Object Name | Select-Object -ExpandProperty Name
}

# --- Report ---
$mode = 'PREVIEW'
if ($Apply) { $mode = 'APPLY' }
Write-Host "Kit version: $kitVersion"
Write-Host "Destination: $destination"
Write-Host "Mode: $mode"
Write-Host ''
Write-Host "New ($($newFiles.Count)):"
foreach ($f in $newFiles) { Write-Host "  + $($f.Rel)" }
Write-Host "Changed ($($changedFiles.Count)):"
foreach ($f in $changedFiles) { Write-Host "  ~ $($f.Rel)" }
Write-Host "Obsolete ($($obsoleteFiles.Count)) (removed only with -Apply):"
foreach ($f in $obsoleteFiles) { Write-Host "  - $($f.Rel)" }
Write-Host "Unchanged: $unchangedCount file(s)"
if ($kept.Count -gt 0) { Write-Host "Kept (not part of the kit, untouched): $($kept -join ', ')" }
Write-Host ''

if (-not $Apply) {
  Write-Host "Preview only. Re-run with -Apply to write these changes."
} else {
  New-Item -ItemType Directory -Force -Path $destination | Out-Null
  foreach ($f in ($newFiles + $changedFiles)) {
    $parent = Split-Path -Parent $f.Target
    New-Item -ItemType Directory -Force -Path $parent | Out-Null
    Copy-Item -LiteralPath $f.Source -Destination $f.Target -Force
  }
  foreach ($f in $obsoleteFiles) {
    Remove-Item -LiteralPath $f.Target -Force
  }
  # Prune now-empty subfolders inside the kit's skill folders (best effort).
  foreach ($id in $kitIds) {
    $dstDir = Join-Path $destination $id
    if (Test-Path -LiteralPath $dstDir -PathType Container) {
      try {
        Get-ChildItem -LiteralPath $dstDir -Recurse -Directory | Sort-Object FullName -Descending | ForEach-Object {
          if (-not (Get-ChildItem -LiteralPath $_.FullName -Force)) {
            Remove-Item -LiteralPath $_.FullName -Force
          }
        }
      } catch {
        Write-Warning "Could not prune empty folders under '$dstDir': $($_.Exception.Message)"
      }
    }
  }
  Write-Host "Applied: copied $($newFiles.Count + $changedFiles.Count) file(s), removed $($obsoleteFiles.Count) obsolete file(s)."
}

# --- AGENTS.md freshness warning (project installs only; this script never writes AGENTS.md) ---
if ($projectResolved) {
  $agentsPath = Join-Path $projectResolved 'AGENTS.md'
  $agentsVersion = $null
  if (Test-Path -LiteralPath $agentsPath -PathType Leaf) {
    $m = [regex]::Match((Get-Content -LiteralPath $agentsPath -Raw), '(?m)^Kit version:\s*(\d+)\.(\d+)')
    if ($m.Success) { $agentsVersion = $m.Groups[1].Value + '.' + $m.Groups[2].Value }
  }
  if (-not $agentsVersion) {
    Write-Warning "Project AGENTS.md at '$agentsPath' is missing or has no 'Kit version:' line. Merge templates/AGENTS.project.md from this kit manually; this script never modifies AGENTS.md."
  } elseif ($kitVersion) {
    $cur = [regex]::Match($kitVersion, '(\d+)\.(\d+)')
    $found = [regex]::Match($agentsVersion, '(\d+)\.(\d+)')
    $curMajor = [int]$cur.Groups[1].Value
    $curMinor = [int]$cur.Groups[2].Value
    $foundMajor = [int]$found.Groups[1].Value
    $foundMinor = [int]$found.Groups[2].Value
    if ($foundMajor -lt $curMajor -or ($foundMajor -eq $curMajor -and $foundMinor -lt $curMinor)) {
      Write-Warning "Project AGENTS.md has kit version $agentsVersion, older than this kit ($kitVersion). Merge templates/AGENTS.project.md manually; this script never modifies AGENTS.md."
    } elseif ($foundMajor -eq $curMajor -and $foundMinor -eq $curMinor) {
      Write-Host "Project AGENTS.md kit version $agentsVersion is up to date."
    } else {
      Write-Host "Project AGENTS.md kit version $agentsVersion is newer than this kit ($kitVersion); left as is."
    }
  }
}

exit 0
