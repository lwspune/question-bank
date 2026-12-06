# Windows' built-in OCR (Windows.Media.Ocr, en-US) over page images, writing each
# page's WORD BOXES as JSON in PDF points, the shape PyMuPDF's get_text("words")
# gives, so extract.py reads an OCR'd page exactly as it reads a text layer.
#
#   powershell -NoProfile -File scripts/clat/ocr.ps1 <imageDir> <dpi>
#     reads <imageDir>\pNNN.png, writes <imageDir>\pNNN.words.json
#
# Used for CLAT 2022: that booklet's text layer substitutes glyphs
# ("commiVVingVhe" for "committing the"), so the page is read from its picture.
#
# -Lines also writes <imageDir>\pNNN.lines.json: {angle, lines: [[word box...]...]},
# the engine's own line grouping and the skew it measured. photo_words.py needs it
# to flatten a PHOTOGRAPHED page (CLAT 2027), whose lines tilt and curve.
param([Parameter(Mandatory = $true)][string]$Dir, [int]$Dpi = 300, [switch]$Lines)
$ErrorActionPreference = "Stop"

Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Storage.StorageFile, Windows.Storage, ContentType = WindowsRuntime]
$null = [Windows.Media.Ocr.OcrEngine, Windows.Foundation, ContentType = WindowsRuntime]
$null = [Windows.Graphics.Imaging.BitmapDecoder, Windows.Graphics.Imaging, ContentType = WindowsRuntime]
$null = [Windows.Globalization.Language, Windows.Globalization, ContentType = WindowsRuntime]

$asTaskGeneric = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object {
    $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1'
  })[0]
function Await($task, $type) {
  $t = $asTaskGeneric.MakeGenericMethod($type).Invoke($null, @($task))
  $t.Wait(-1) | Out-Null
  $t.Result
}

$engine = [Windows.Media.Ocr.OcrEngine]::TryCreateFromLanguage((New-Object Windows.Globalization.Language 'en-US'))
if (-not $engine) { throw "no en-US OCR engine on this machine" }
$scale = 72.0 / $Dpi

Get-ChildItem -LiteralPath $Dir -Filter 'p*.png' | Sort-Object Name | ForEach-Object {
  $file = Await ([Windows.Storage.StorageFile]::GetFileFromPathAsync($_.FullName)) ([Windows.Storage.StorageFile])
  $stream = Await ($file.OpenAsync([Windows.Storage.FileAccessMode]::Read)) ([Windows.Storage.Streams.IRandomAccessStream])
  $decoder = Await ([Windows.Graphics.Imaging.BitmapDecoder]::CreateAsync($stream)) ([Windows.Graphics.Imaging.BitmapDecoder])
  $bitmap = Await ($decoder.GetSoftwareBitmapAsync()) ([Windows.Graphics.Imaging.SoftwareBitmap])
  $result = Await ($engine.RecognizeAsync($bitmap)) ([Windows.Media.Ocr.OcrResult])
  $words = New-Object System.Collections.ArrayList
  $lineList = New-Object System.Collections.ArrayList
  foreach ($line in $result.Lines) {
    $lw = New-Object System.Collections.ArrayList
    foreach ($w in $line.Words) {
      $r = $w.BoundingRect
      $box = @([math]::Round($r.X * $scale, 2), [math]::Round($r.Y * $scale, 2),
          [math]::Round(($r.X + $r.Width) * $scale, 2), [math]::Round(($r.Y + $r.Height) * $scale, 2), $w.Text)
      [void]$words.Add($box)
      [void]$lw.Add($box)
    }
    [void]$lineList.Add($lw.ToArray())
  }
  $stream.Dispose()
  $utf8 = New-Object System.Text.UTF8Encoding $false
  $out = Join-Path $_.DirectoryName ($_.BaseName + '.words.json')
  [System.IO.File]::WriteAllText($out, (ConvertTo-Json -InputObject $words.ToArray() -Depth 3 -Compress), $utf8)
  if ($Lines) {
    $angle = if ($result.TextAngle -ne $null) { [double]$result.TextAngle } else { 0.0 }
    $payload = [ordered]@{ angle = $angle; lines = $lineList.ToArray() }
    $lout = Join-Path $_.DirectoryName ($_.BaseName + '.lines.json')
    [System.IO.File]::WriteAllText($lout, (ConvertTo-Json -InputObject $payload -Depth 5 -Compress), $utf8)
  }
  Write-Output ("{0}: {1} words" -f $_.Name, $words.Count)
}
