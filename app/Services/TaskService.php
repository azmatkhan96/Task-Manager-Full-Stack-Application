<?php

namespace App\Services;

use App\Models\Task;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class TaskService
{
    // Get all tasks with filters and pagination
    public function getTasks(User $user, array $filters = [])
    {
        $query = Task::with('user:id,name,email');

        // Regular user can see only own tasks
        if (!$user->isAdmin()) {
            $query->where('user_id', $user->id);
        }

        // Filter by status
        if (!empty($filters['status'])) {
            $query->where('status', $filters['status']);
        }

        // Filter by priority
        if (!empty($filters['priority'])) {
            $query->where('priority', $filters['priority']);
        }

        return $query
            ->latest()
            ->paginate($filters['per_page'] ?? 10);
    }

    //Create task
    public function createTask(User $user, array $data): Task
    {
        return DB::transaction(function () use ($user, $data) {

            // User cannot assign task to another user
            // Admin can optionally assign task to another user
            $ownerId = $user->isAdmin()
                ? ($data['user_id'] ?? $user->id)
                : $user->id;

            unset($data['user_id']);

            $data['user_id'] = $ownerId;

            return Task::create($data);
        });
    }

    // Find task with authorization
    public function findTask(User $user, int $taskId): Task
    {
        $task = Task::with('user:id,name,email')
            ->findOrFail($taskId);

        if (
            !$user->isAdmin() &&
            $task->user_id !== $user->id
        ) {
            abort(403, 'You are not authorized to access this task.');
        }

        return $task;
    }

    // Update task
    public function updateTask(
        User $user,
        int $taskId,
        array $data
    ): Task {

        return DB::transaction(function () use (
            $user,
            $taskId,
            $data
        ) {

            $task = $this->findTask($user, $taskId);

            unset($data['user_id']);

            $task->update($data);

            return $task->fresh('user:id,name,email');
        });
    }

    //Delete task
    public function deleteTask(User $user, int $taskId): bool
    {
        return DB::transaction(function () use ($user, $taskId) {

            $task = $this->findTask($user, $taskId);

            return (bool) $task->delete();
        });
    }
}