# Turn a Word question paper into a PDF with Word itself, so equations and
# layout come out as printed (tracker-grade:pull). Needs Microsoft Word.
#   powershell -NoProfile -ExecutionPolicy Bypass -File docx2pdf.ps1 <in.docx> <out.pdf>
param([Parameter(Mandatory = $true)][string]$In, [Parameter(Mandatory = $true)][string]$Out)
$ErrorActionPreference = 'Stop'
$word = New-Object -ComObject Word.Application
$word.Visible = $false
try {
  $doc = $word.Documents.Open($In, $false, $true)
  $doc.ExportAsFixedFormat($Out, 17)
  $doc.Close($false)
} finally {
  $word.Quit()
}
