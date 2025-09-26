# Disk Space Diagnosis Script
Write-Host "=== CliMalaria Disk Space Diagnosis ===" -ForegroundColor Green
Write-Host ""

Write-Host "1. Current Disk Space:" -ForegroundColor Yellow
Get-WmiObject -Class Win32_LogicalDisk | Select-Object DeviceID, @{Name="Size(GB)";Expression={[math]::Round($_.Size/1GB,2)}}, @{Name="FreeSpace(GB)";Expression={[math]::Round($_.FreeSpace/1GB,2)}}, @{Name="PercentFree";Expression={[math]::Round(($_.FreeSpace/$_.Size)*100,2)}}

Write-Host ""
Write-Host "2. Current Partitions:" -ForegroundColor Yellow
Get-Partition | Format-Table -AutoSize

Write-Host ""
Write-Host "3. Checking if we can extend C: drive..." -ForegroundColor Yellow
try {
    $supportedSize = Get-PartitionSupportedSize -DriveLetter C
    Write-Host "Current C: size: $([math]::Round($supportedSize.Size/1GB,2)) GB" -ForegroundColor Green
    Write-Host "Maximum possible size: $([math]::Round($supportedSize.SizeMax/1GB,2)) GB" -ForegroundColor Green
    Write-Host "Available to extend: $([math]::Round(($supportedSize.SizeMax - $supportedSize.Size)/1GB,2)) GB" -ForegroundColor Green
}
catch {
    Write-Host "Error checking partition size: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host ""
Write-Host "4. Checking for unallocated space..." -ForegroundColor Yellow
$disk = Get-Disk 0
Write-Host "Total disk size: $([math]::Round($disk.Size/1GB,2)) GB"
$partitions = Get-Partition -DiskNumber 0
$usedSpace = ($partitions | Measure-Object Size -Sum).Sum
Write-Host "Used by partitions: $([math]::Round($usedSpace/1GB,2)) GB"
Write-Host "Unallocated space: $([math]::Round(($disk.Size - $usedSpace)/1GB,2)) GB"

Write-Host ""
Write-Host "=== End Diagnosis ===" -ForegroundColor Green
