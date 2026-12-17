<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Schedule extends Model
{
    protected $fillable = [
        'application_id',
        'title',
        'type',
        'scheduled_at',
        'description',
        'is_completed',
    ];

    protected function casts(): array
    {
        return [
            'scheduled_at' => 'datetime',
            'is_completed' => 'boolean',
        ];
    }

    public function application(): BelongsTo
    {
        return $this->belongsTo(Application::class);
    }
}
