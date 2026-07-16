$paths = @()
$paths += Get-ChildItem -Path "specs", "docs" -Filter "*.md" -File
$paths += Get-Item "README.md"
$paths += Get-Item "backend/package.json"
$paths += Get-Item "frontend/package.json"

$replacements = @(
  @("Huamn", "Huaman"),
  @("Lnea", "Linea"),
  @("lnea", "linea"),
  @("Versin", "Version"),
  @("versin", "version"),
  @("aprobacin", "aprobacion"),
  @("Metodologa", "Metodologia"),
  @("Duracin", "Duracion"),
  @("Descripcin", "Descripcion"),
  @("Configuracin", "Configuracion"),
  @("configuracin", "configuracion"),
  @("Autenticacin", "Autenticacion"),
  @("autenticacin", "autenticacion"),
  @("Gestin", "Gestion"),
  @("gestin", "gestion"),
  @("Categoras", "Categorias"),
  @("categoras", "categorias"),
  @("Catlogo", "Catalogo"),
  @("catlogo", "catalogo"),
  @("Imgenes", "Imagenes"),
  @("imgenes", "imagenes"),
  @("Produccin", "Produccion"),
  @("produccin", "produccion"),
  @("contrasea", "contrasena"),
  @("Contrasea", "Contrasena"),
  @("sesin", "sesion"),
  @("Sesin", "Sesion"),
  @("electrnico", "electronico"),
  @("Telfono", "Telefono"),
  @("telfono", "telefono")
)

foreach ($path in $paths) {
  $text = Get-Content -LiteralPath $path.FullName -Raw
  foreach ($pair in $replacements) {
    $text = $text.Replace($pair[0], $pair[1])
  }
  Set-Content -LiteralPath $path.FullName -Value $text -NoNewline -Encoding utf8
}
