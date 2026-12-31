<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Application extends Model
{
    protected $fillable = [
        'user_id',
        'company_name',
        'position',
        'status',
        'job_type',
        'location',
        'job_url',
        'applied_at',
        'notes',
        'card_color',
    ];

    protected static function booted(): void
    {
        static::creating(function (Application $application) {
            $colors = [
                'butter',
                'peach',
                'mint',
                'lavender',
                'sky',
                'rose',
            ];

            $application->card_color = $colors[array_rand($colors)];
        });
    }

    protected function casts(): array
    {
        return [
            'applied_at' => 'date',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function schedules(): HasMany
    {
        return $this->hasMany(Schedule::class);
    }
}
