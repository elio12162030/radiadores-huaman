$ErrorActionPreference = "Stop"

if (-not $env:PROD_API_URL) {
  throw "Falta PROD_API_URL. Ejemplo: https://tu-backend.onrender.com/api/v1"
}

if (-not $env:PROD_FRONTEND_URL) {
  throw "Falta PROD_FRONTEND_URL. Ejemplo: https://tu-frontend.vercel.app"
}

function Test-Url($Name, $Url) {
  Write-Host "Validando $Name -> $Url"
  $response = Invoke-WebRequest -Uri $Url -Method GET -UseBasicParsing -TimeoutSec 30
  if ($response.StatusCode -lt 200 -or $response.StatusCode -ge 400) {
    throw "$Name respondio con HTTP $($response.StatusCode)"
  }
  Write-Host "OK $Name HTTP $($response.StatusCode)"
}

$apiBase = $env:PROD_API_URL.TrimEnd("/")
$frontend = $env:PROD_FRONTEND_URL.TrimEnd("/")

Test-Url "Backend health" "$apiBase/health"
Test-Url "Frontend home" "$frontend/"
Test-Url "Frontend productos" "$frontend/productos"

Write-Host "Validacion basica de produccion completada."
