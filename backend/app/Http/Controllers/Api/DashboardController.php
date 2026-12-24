<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $user = $request->user();

        $applications = $user->applications();

        $totalApplications = (clone $applications)->count();

        $applicationBreakdown = (clone $applications)
            ->select('status', DB::raw('COUNT(*) as total'))
            ->groupBy('status')
            ->pluck('total', 'status');

        $inProgress = (int) ($applicationBreakdown['Assessment'] ?? 0)
            + (int) ($applicationBreakdown['Interview'] ?? 0);

        $upcomingSchedules = $user->applications()
            ->with(['schedules' => function ($query) {
                $query->where('is_completed', false)
                    ->where('scheduled_at', '>=', now())
                    ->orderBy('scheduled_at')
                    ->limit(5);
            }])
            ->get()
            ->flatMap(fn ($application) =>
                $application->schedules->map(fn ($schedule) => [
                    'id' => $schedule->id,
                    'application_id' => $application->id,
                    'company_name' => $application->company_name,
                    'position' => $application->position,
                    'title' => $schedule->title,
                    'type' => $schedule->type,
                    'scheduled_at' => $schedule->scheduled_at,
                ])
            )
            ->sortBy('scheduled_at')
            ->take(5)
            ->values();

        $recentApplications = $user->applications()
            ->latest()
            ->limit(5)
            ->get();

        return response()->json([
            'status' => 'success',
            'data' => [
                'summary' => [
                    'total_applications' => $totalApplications,
                    'in_progress' => $inProgress,
                    'offers' => (int) ($applicationBreakdown['Offer'] ?? 0),
                    'rejected' => (int) ($applicationBreakdown['Rejected'] ?? 0),
                ],
                'application_breakdown' => [
                    'Applied' => (int) ($applicationBreakdown['Applied'] ?? 0),
                    'Assessment' => (int) ($applicationBreakdown['Assessment'] ?? 0),
                    'Interview' => (int) ($applicationBreakdown['Interview'] ?? 0),
                    'Offer' => (int) ($applicationBreakdown['Offer'] ?? 0),
                    'Rejected' => (int) ($applicationBreakdown['Rejected'] ?? 0),
                ],
                'upcoming_schedules' => $upcomingSchedules,
                'recent_applications' => $recentApplications,
            ],
        ]);
    }
}
