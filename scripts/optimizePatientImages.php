<?php

$root = dirname(__DIR__) . '/public/images/patient';
$iterator = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($root));

foreach ($iterator as $file) {
    if (!$file->isFile() || strtolower($file->getExtension()) !== 'jpg') {
        continue;
    }

    $source = $file->getPathname();
    $target = preg_replace('/\.jpg$/i', '.webp', $source);
    if (!$target || is_file($target) && filemtime($target) >= filemtime($source)) {
        continue;
    }

    $image = @imagecreatefromjpeg($source);
    if (!$image) {
        continue;
    }

    $width = imagesx($image);
    $height = imagesy($image);
    $maxWidth = 1400;
    $scale = min(1, $maxWidth / $width);
    $newWidth = max(1, (int) round($width * $scale));
    $newHeight = max(1, (int) round($height * $scale));
    $optimized = imagecreatetruecolor($newWidth, $newHeight);
    imagecopyresampled($optimized, $image, 0, 0, 0, 0, $newWidth, $newHeight, $width, $height);
    imagewebp($optimized, $target, 78);
    imagedestroy($optimized);
    imagedestroy($image);
    echo basename($target) . PHP_EOL;
}
