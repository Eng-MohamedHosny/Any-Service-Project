Add-Type -AssemblyName System.Drawing
$files = Get-ChildItem ".\images\cursor-images\*.png"
$imgFile = $files | Where-Object { $_.Length -eq 218451 } | Select-Object -First 1
$img = [System.Drawing.Image]::FromFile($imgFile.FullName)

# Use the exact same angle (-30) as the default cursor
$angle = -30

$rad = $angle * [math]::Pi / 180
$cos = [math]::Abs([math]::Cos($rad))
$sin = [math]::Abs([math]::Sin($rad))
$newImgWidth = [int]($img.Width * $cos + $img.Height * $sin)
$newImgHeight = [int]($img.Width * $sin + $img.Height * $cos)

$rotatedBmp = New-Object System.Drawing.Bitmap($newImgWidth, $newImgHeight)
$g1 = [System.Drawing.Graphics]::FromImage($rotatedBmp)
$g1.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g1.TranslateTransform($newImgWidth / 2, $newImgHeight / 2)
$g1.RotateTransform($angle)
$g1.TranslateTransform(-$img.Width / 2, -$img.Height / 2)
$g1.DrawImage($img, 0, 0)
$g1.Dispose()

$maxDim = 64
$scale = [math]::Min([double]$maxDim / $newImgWidth, [double]$maxDim / $newImgHeight)
$finalWidth = [int][math]::Round($newImgWidth * $scale)
$finalHeight = [int][math]::Round($newImgHeight * $scale)
if ($finalWidth -le 0) { $finalWidth = 1 }
if ($finalHeight -le 0) { $finalHeight = 1 }

$finalBmp = New-Object System.Drawing.Bitmap($finalWidth, $finalHeight)
$g2 = [System.Drawing.Graphics]::FromImage($finalBmp)
$g2.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g2.DrawImage($rotatedBmp, 0, 0, $finalWidth, $finalHeight)
$g2.Dispose()

$outFile = [System.IO.Path]::Combine($imgFile.DirectoryName, "cursor-active-rotated-resized.png")
$finalBmp.Save($outFile, [System.Drawing.Imaging.ImageFormat]::Png)

$rotatedBmp.Dispose()
$finalBmp.Dispose()
$img.Dispose()
