# Phát hành phiên bản mới của PBTC lên GitHub (bản PowerShell, không cần Python).
#
# Cách dùng, chạy trong thư mục app:
#   powershell -ExecutionPolicy Bypass -File tools\phat-hanh.ps1 1.2.0
#
# Trước khi chạy, viết ghi chú cho phiên bản mới ở 2 chỗ:
#   1. CHANGELOG.md: thêm mục "## [1.2.0] - YYYY-MM-DD" lên trên cùng.
#   2. index.html: thêm {v:'1.2.0',date:'YYYY-MM-DD',vi:[...],en:[...]} lên ĐẦU danh sách CHANGELOG.
param([Parameter(Mandatory = $true)][string]$Version)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root
$utf8 = New-Object System.Text.UTF8Encoding $false

if ($Version -notmatch '^\d+\.\d+\.\d+$') { Write-Host "Số phiên bản phải có dạng 1.2.0" -ForegroundColor Red; exit 1 }

$log = [IO.File]::ReadAllText((Join-Path $root 'CHANGELOG.md'), $utf8)
if (-not $log.Contains("## [$Version]")) { Write-Host "CHANGELOG.md chưa có mục '## [$Version] - ngày'. Hãy thêm ghi chú trước." -ForegroundColor Red; exit 1 }

$html = [IO.File]::ReadAllText((Join-Path $root 'index.html'), $utf8)
$m = [regex]::Match($html, "const CHANGELOG=\[\s*\{v:'([^']+)'")
if (-not $m.Success -or $m.Groups[1].Value -ne $Version) {
  Write-Host "Mục đầu tiên của CHANGELOG trong index.html phải là v:'$Version'." -ForegroundColor Red; exit 1
}

$pkgPath = Join-Path $root 'package.json'
$pkg = [IO.File]::ReadAllText($pkgPath, $utf8)
$pkg = [regex]::Replace($pkg, '"version":\s*"[^"]*"', '"version": "' + $Version + '"', 1)
[IO.File]::WriteAllText($pkgPath, $pkg, $utf8)

$swPath = Join-Path $root 'sw.js'
if (Test-Path $swPath) {
  $sw = [IO.File]::ReadAllText($swPath, $utf8)
  $sw = [regex]::Replace($sw, "const CACHE = '[^']*';", "const CACHE = 'pbtc-v$Version';")
  [IO.File]::WriteAllText($swPath, $sw, $utf8)
}
Write-Host "Đã đặt phiên bản $Version." -ForegroundColor Green

git add -A
git commit -m "PBTC $Version"
if ($LASTEXITCODE -ne 0) { Write-Host "Không commit được (có thể không có gì thay đổi)." -ForegroundColor Yellow }
git tag "v$Version"
if ($LASTEXITCODE -ne 0) { Write-Host "Không tạo được tag v$Version (có thể đã tồn tại)." -ForegroundColor Red; exit 1 }

$ans = Read-Host "Đẩy lên GitHub và phát hành v$Version? (y/n)"
if ($ans -ne 'y') { Write-Host "Chưa đẩy. Khi sẵn sàng, chạy: git push; git push origin v$Version"; exit 0 }
git push
git push origin "v$Version"
Write-Host "Xong. Mở tab Actions trên GitHub, khoảng 3-5 phút sau file cài đặt sẽ có ở trang Releases." -ForegroundColor Green
