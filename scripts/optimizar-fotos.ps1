<#
  Optimiza fotos para la web (solo Windows, sin instalar nada).

  - Convierte JPG, PNG y HEIC (iPhone) a JPG.
  - Reduce el lado mayor a -Max píxeles (1600 para galerías, 400 para la junta).
  - Respeta la orientación de la foto (EXIF) para que no salgan giradas.
  - Las guarda como foto-01.jpg, foto-02.jpg... en la carpeta de destino.

  Uso (desde la carpeta del proyecto):
    powershell -ExecutionPolicy Bypass -File scripts\optimizar-fotos.ps1 `
      -Origen "C:\ruta\fotos-originales" `
      -Destino "src\assets\events\nombre-evento"

  Opciones:
    -Max 1600        Tamaño máximo del lado mayor (por defecto 1600).
    -Prefijo foto    Prefijo del nombre de archivo (por defecto "foto").

  Nota: para HEIC, Windows necesita la extensión "HEIF Image Extensions" de Microsoft Store.
#>
param(
  [Parameter(Mandatory = $true)][string]$Origen,
  [Parameter(Mandatory = $true)][string]$Destino,
  [int]$Max = 1600,
  [string]$Prefijo = 'foto'
)

Add-Type -AssemblyName PresentationCore, WindowsBase
New-Item -ItemType Directory -Force $Destino | Out-Null

$extensiones = '.jpg', '.jpeg', '.png', '.heic', '.heif', '.webp'
$archivos = Get-ChildItem $Origen -File | Where-Object { $extensiones -contains $_.Extension.ToLower() } | Sort-Object Name
$i = 0

foreach ($f in $archivos) {
  $i++
  $salida = Join-Path $Destino ("{0}-{1:D2}.jpg" -f $Prefijo, $i)
  try {
    $stream = [IO.File]::OpenRead($f.FullName)
    $dec = [Windows.Media.Imaging.BitmapDecoder]::Create($stream, 'PreservePixelFormat', 'OnLoad')
    $stream.Close()
    $frame = $dec.Frames[0]

    $orient = 1
    foreach ($q in '/app1/ifd/{ushort=274}', '/ifd/{ushort=274}') {
      try { $v = $frame.Metadata.GetQuery($q); if ($v) { $orient = [int]$v; break } } catch {}
    }

    $escala = [Math]::Min(1.0, $Max / [Math]::Max($frame.PixelWidth, $frame.PixelHeight))
    $tg = New-Object Windows.Media.TransformGroup
    $tg.Children.Add((New-Object Windows.Media.ScaleTransform($escala, $escala)))
    switch ($orient) {
      3 { $tg.Children.Add((New-Object Windows.Media.RotateTransform(180))) }
      6 { $tg.Children.Add((New-Object Windows.Media.RotateTransform(90))) }
      8 { $tg.Children.Add((New-Object Windows.Media.RotateTransform(270))) }
    }
    $tb = New-Object Windows.Media.Imaging.TransformedBitmap($frame, $tg)

    $enc = New-Object Windows.Media.Imaging.JpegBitmapEncoder
    $enc.QualityLevel = 82
    $enc.Frames.Add([Windows.Media.Imaging.BitmapFrame]::Create($tb))
    $fs = [IO.File]::Create($salida); $enc.Save($fs); $fs.Close()

    "{0} <- {1} ({2}x{3}) {4} KB" -f (Split-Path $salida -Leaf), $f.Name, $tb.PixelWidth, $tb.PixelHeight, [int]((Get-Item $salida).Length / 1KB)
  } catch {
    Write-Warning ("No se pudo convertir {0}: {1}" -f $f.Name, $_.Exception.Message)
  }
}
