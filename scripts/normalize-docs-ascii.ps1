$paths = @()
$paths += Get-ChildItem -Path "specs", "docs" -Filter "*.md" -File
$paths += Get-Item "README.md"
$paths += Get-Item "backend/package.json"
$paths += Get-Item "frontend/package.json"

foreach ($path in $paths) {
  $text = Get-Content -LiteralPath $path.FullName -Raw
  $text = $text.Replace([char]0x2013, "-")
  $text = $text.Replace([char]0x2014, "-")
  $text = $text -replace [regex]::Escape(([char]0x2192).ToString()), "->"
  $text = [regex]::Replace($text, '[^\u0009\u000A\u000D\u0020-\u007E]', '')
  Set-Content -LiteralPath $path.FullName -Value $text -NoNewline -Encoding utf8
}
