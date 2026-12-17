<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreApplicationRequest;
use App\Http\Requests\UpdateApplicationRequest;
use App\Http\Resources\ApplicationResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class ApplicationController extends Controller
{
    public function index(): AnonymousResourceCollection
    {
        $applications = request()->user()
            ->applications()
            ->latest()
            ->paginate(10);

        return ApplicationResource::collection($applications);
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
