[CmdletBinding()]
param(
    [int]$Runs = 10
)

Write-Host "Measuring $Runs PowerShell 7 startup runs (with profile)..."
$samples = @()

for ($i = 1; $i -le $Runs; $i++) {
    $sw = [System.Diagnostics.Stopwatch]::StartNew()
    & pwsh -Command 'exit' *> $null
    $sw.Stop()
    $ms = [math]::Round($sw.Elapsed.TotalMilliseconds, 1)
    $samples += $ms
    Write-Host ("  run {0,2}: {1,6} ms" -f $i, $ms)
}

$sorted = $samples | Sort-Object
$mid = [math]::Floor($sorted.Count / 2)
$median = if ($sorted.Count % 2 -eq 0) { [math]::Round(($sorted[$mid - 1] + $sorted[$mid]) / 2, 1) } else { $sorted[$mid] }
Write-Host ("`nMedian: {0} ms | Min: {1} ms | Max: {2} ms" -f $median, $sorted[0], $sorted[-1])
