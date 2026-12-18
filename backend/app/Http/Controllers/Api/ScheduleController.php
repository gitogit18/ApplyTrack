<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreScheduleRequest;
use App\Http\Requests\UpdateScheduleRequest;
use App\Http\Resources\ScheduleResource;
use App\Models\Schedule;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ScheduleController extends Controller
{
    public function index(Request $request, int $application): JsonResponse
    {
        $userApplication = $request->user()
            ->applications()
            ->findOrFail($application);

        $schedules = $userApplication->schedules()
            ->orderBy('scheduled_at')
            ->paginate(10);

        return response()->json([
            'status' => 'success',
            'data' => ScheduleResource::collection($schedules),
            'meta' => [
                'current_page' => $schedules->currentPage(),
                'last_page' => $schedules->lastPage(),
                'per_page' => $schedules->perPage(),
                'total' => $schedules->total(),
            ],
        ]);
    }

    public function store(
        StoreScheduleRequest $request,
        int $application
    ): ScheduleResource {
        $userApplication = $request->user()
            ->applications()
            ->findOrFail($application);

        $schedule = $userApplication->schedules()
            ->create($request->validated());

        return new ScheduleResource($schedule);
    }

    public function show(
        Request $request,
        int $application,
        int $schedule
    ): ScheduleResource {
        $userApplication = $request->user()
            ->applications()
            ->findOrFail($application);

        $schedule = $userApplication->schedules()
            ->findOrFail($schedule);

        return new ScheduleResource($schedule);
    }

    public function update(
        UpdateScheduleRequest $request,
        int $application,
        int $schedule
    ): ScheduleResource {
        $userApplication = $request->user()
            ->applications()
            ->findOrFail($application);

        $schedule = $userApplication->schedules()
            ->findOrFail($schedule);

        $schedule->update($request->validated());

        return new ScheduleResource($schedule->refresh());
    }

    public function destroy(
        Request $request,
        int $application,
        int $schedule
    ): JsonResponse {
        $userApplication = $request->user()
            ->applications()
            ->findOrFail($application);

        $schedule = $userApplication->schedules()
            ->findOrFail($schedule);

        $schedule->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'Schedule deleted successfully.',
        ]);
    }
}
