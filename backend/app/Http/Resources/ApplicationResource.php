<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ApplicationResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'company_name' => $this->company_name,
            'position' => $this->position,
            'status' => $this->status,
            'card_color' => $this->card_color,
            'job_type' => $this->job_type,
            'location' => $this->location,
            'job_url' => $this->job_url,
            'applied_at' => $this->applied_at?->toDateString(),
            'notes' => $this->notes,

            'schedules' => $this->whenLoaded('schedules'),

            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}
