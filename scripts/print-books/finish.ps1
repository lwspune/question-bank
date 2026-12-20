# Finish a print book in Word (scripts/print-books/README.md): the index where
# the [[INDEX]] paragraph is (subjects + chapters with page numbers), a
# "Page X of Y" footer, then save the .docx and export the PDF beside it.
#   powershell -NoProfile -File finish.ps1 -Docx <file.docx> [<file.docx> ...]
param([Parameter(Mandatory=$true)][string[]]$Docx)
$ErrorActionPreference = "Stop"
$word = New-Object -ComObject Word.Application
$word.Visible = $false
$word.DisplayAlerts = 0
try {
  foreach ($d in $Docx) {
    $full = (Resolve-Path -LiteralPath $d).Path
    $pdf = [System.IO.Path]::ChangeExtension($full, ".pdf")
    $doc = $word.Documents.Open($full, $false, $false)

    # the index
    $find = $doc.Content
    $find.Find.ClearFormatting()
    if (-not $find.Find.Execute("[[INDEX]]")) { throw "no [[INDEX]] mark in $full" }
    $find.Text = "Index"
    $p = $find.Paragraphs(1).Range
    $p.Font.Bold = $true
    $p.Font.Size = 16
    $p.ParagraphFormat.Alignment = 1
    $p.ParagraphFormat.SpaceBefore = 14
    $p.ParagraphFormat.SpaceAfter = 8
    $p.ParagraphFormat.OutlineLevel = 10
    $p.InsertParagraphAfter()
    $at = $p.Paragraphs(1).Next().Range
    $at.Font.Bold = $false
    $at.Font.Size = 10
    $at.ParagraphFormat.Alignment = 0
    $at.Collapse(1)
    # range, heading styles, levels 1-2, no TC fields, -, right-aligned numbers, page numbers, -, hyperlinks, -, outline levels
    $toc = $doc.TablesOfContents.Add($at, $true, 1, 2, $false, "", $true, $true, "", $true, $true, $true)
    $doc.Styles.Item("TOC 1").Font.Bold = $true
    $doc.Styles.Item("TOC 1").ParagraphFormat.SpaceBefore = 6
    # Word leaves an empty line after the index (part of the field, so it cannot be
    # deleted). When the index fills its last page exactly, that line spills onto a
    # blank page of its own. So the LINE starts the new page (at 1 pt) and the first
    # subject, which comes right after it, does not.
    $after = $toc.Range
    $after.Collapse(0)
    $after = $after.Paragraphs(1)
    $after.Range.Font.Size = 1
    $after.SpaceBefore = 0
    $after.SpaceAfter = 0
    $after.LineSpacingRule = 4
    $after.LineSpacing = 1
    $after.PageBreakBefore = $true
    $after.Next().PageBreakBefore = $false

    # Page X of Y, centred, in every section's footer
    foreach ($s in $doc.Sections) {
      $f = $s.Footers.Item(1).Range
      $f.Text = ""
      $f.ParagraphFormat.Alignment = 1
      $f.Font.Size = 9
      $f.InsertAfter("Page ")
      $f.Collapse(0)
      $doc.Fields.Add($f, 33) | Out-Null
      $f = $s.Footers.Item(1).Range
      $f.Collapse(0)
      $f.InsertAfter(" of ")
      $f.Collapse(0)
      $doc.Fields.Add($f, 26) | Out-Null
    }

    $doc.Repaginate()
    $toc.Update()
    $doc.Repaginate()
    $toc.Update()
    $pages = $doc.ComputeStatistics(2)
    $doc.Save()
    $doc.ExportAsFixedFormat($pdf, 17)
    $doc.Close(0)
    Write-Output "$pdf  pages=$pages"
  }
} catch {
  Write-Output ("finish.ps1 failed: " + $_.Exception.Message + "`n" + $_.InvocationInfo.PositionMessage)
  $failed = $true
} finally {
  # close anything still open WITHOUT saving: an unsaved document makes Quit wait on a hidden prompt
  try { if ($word.Documents.Count -gt 0) { $word.Documents.Close([ref]0) } } catch { }
  $word.Quit([ref]0)
  [System.Runtime.InteropServices.Marshal]::ReleaseComObject($word) | Out-Null
}
if ($failed) { exit 1 }
