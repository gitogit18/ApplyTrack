<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreApplicationRequest;
use App\Http\Requests\UpdateApplicationRequest;
use App\Http\Resources\ApplicationResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Validation\Rule;
use Illuminate\Http\Request;

class ApplicationController extends Controller
{
   
    public function index(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'search' => ['sometimes', 'nullable', 'string', 'max:255'],
            'status' => [
                'sometimes',
                'nullable',
                Rule::in([
                    'Applied',
                    'Assessment',
                    'Interview',
                    'Offer',
                    'Rejected',
                ]),
            ],
            'job_type' => ['sometimes', 'nullable', 'string', 'max:100'],
            'sort' => ['sometimes', Rule::in(['latest', 'oldest'])],
            'per_page' => ['sometimes', 'integer', 'min:1', 'max:100'],
        ]);

        $query = $request->user()->applications();

        // Search by company name or position
        if (! empty($validated['search'])) {
            $search = $validated['search'];

            $query->where(function ($q) use ($search) {
                $q->where('company_name', 'ilike', "%{$search}%")
                    ->orWhere('position', 'ilike', "%{$search}%");
            });
        }

        // Filter by application status
        if (! empty($validated['status'])) {
            $query->where('status', $validated['status']);
        }

        // Filter by job type
        if (! empty($validated['job_type'])) {
            $query->where('job_type', $validated['job_type']);
        }

        // Sorting
        $sort = $validated['sort'] ?? 'latest';

        if ($sort === 'oldest') {
            $query->oldest();
        } else {
            $query->latest();
        }

        $applications = $query->paginate(
            $validated['per_page'] ?? 10
        )->withQueryString();

        return response()->json([
            'status' => 'success',
            'data' => ApplicationResource::collection($applications),
            'meta' => [
                'current_page' => $applications->currentPage(),
                'last_page' => $applications->lastPage(),
                'per_page' => $applications->perPage(),
                'total' => $applications->total(),
            ],
        ]);
    }


    public function store(StoreApplicationRequest $request): ApplicationResource
    {
        $application = $request->user()
            ->applications()
            ->create($request->validated());

        return new ApplicationResource($application);
    }

    public function show(int $application): ApplicationResource
    {
        $record = request()->user()
            ->applications()
            ->with('schedules')
            ->findOrFail($application);

        return new ApplicationResource($record);
    }

    public function update(
        UpdateApplicationRequest $request,
        int $application
    ): ApplicationResource {
        $record = $request->user()
            ->applications()
            ->findOrFail($application);

        $record->update($request->validated());

        return new ApplicationResource($record);
    }

    public function destroy(int $application): JsonResponse
    {
        $record = request()->user()
            ->applications()
            ->findOrFail($application);

        $record->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'Application deleted successfully.',
        ]);
    }
}
