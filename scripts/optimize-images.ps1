$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$root = Split-Path -Parent $PSScriptRoot
function Save-ResizedImage {
  param([string]$InputPath,[string]$OutputPath,[int]$Width,[bool]$Jpeg=$false)
  $original = [System.Drawing.Image]::FromFile((Join-Path $root $InputPath))
  try {
    $height = [int][Math]::Round($original.Height * $Width / $original.Width)
    $bitmap = [System.Drawing.Bitmap]::new($Width,$height,[System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    try {
      $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
      try {
        $graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
        $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $graphics.DrawImage($original,0,0,$Width,$height)
      } finally { $graphics.Dispose() }
      $destination = Join-Path $root $OutputPath
      if ($Jpeg) {
        $encoder = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object MimeType -eq 'image/jpeg'
        $parameters = [System.Drawing.Imaging.EncoderParameters]::new(1)
        $parameters.Param[0] = [System.Drawing.Imaging.EncoderParameter]::new([System.Drawing.Imaging.Encoder]::Quality,[long]85)
        try { $bitmap.Save($destination,$encoder,$parameters) } finally { $parameters.Dispose() }
      } else { $bitmap.Save($destination,[System.Drawing.Imaging.ImageFormat]::Png) }
    } finally { $bitmap.Dispose() }
  } finally { $original.Dispose() }
}
foreach ($name in @('barcode','battery','qr','screenshot','wallet','wamr')) {
  Save-ResizedImage "src/assets/$name.png" "src/assets/$name-small.png" 256
}
Save-ResizedImage 'src/assets/utilitysoft_labs_icon.png' 'src/assets/utilitysoft_labs_icon-small.png' 128
Save-ResizedImage 'public/utilitysoft_labs_icon.png' 'public/favicon.png' 96
Save-ResizedImage 'public/images/home/hero-phone.png' 'public/images/home/hero-phone-800.png' 800
Save-ResizedImage 'public/images/home/hero-phone.png' 'public/images/home/hero-phone-480.png' 480
Save-ResizedImage 'public/images/home/hero-background.png' 'public/images/home/hero-background.jpg' 1672 $true
