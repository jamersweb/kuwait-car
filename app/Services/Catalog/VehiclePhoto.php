<?php

namespace App\Services\Catalog;

use finfo;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class VehiclePhoto
{
    public function store(UploadedFile $file): string
    {
        $bytes = file_get_contents($file->getRealPath());

        if ($bytes === false) {
            throw ValidationException::withMessages([
                'photo' => 'Use a JPEG, PNG, or WebP photo.',
            ]);
        }

        $mime = (new finfo(FILEINFO_MIME_TYPE))->buffer($bytes);
        $extension = match ($mime) {
            'image/jpeg' => 'jpg',
            'image/png' => 'png',
            'image/webp' => 'webp',
            default => null,
        };

        if ($extension === null || getimagesizefromstring($bytes) === false) {
            throw ValidationException::withMessages([
                'photo' => 'Use a JPEG, PNG, or WebP photo.',
            ]);
        }

        $path = 'vehicles/'.Str::uuid()->toString().'.'.$extension;
        Storage::disk('public')->put($path, $bytes);

        return $path;
    }
}
