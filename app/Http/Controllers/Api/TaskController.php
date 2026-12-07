<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreTaskRequest;
use App\Http\Requests\UpdateTaskRequest;
use App\Services\TaskService;
use Illuminate\Http\Request;

class TaskController extends Controller
{
     protected TaskService $taskService;

    public function __construct(TaskService $taskService)
    {
        $this->taskService = $taskService;
    }

    public function index(Request $request)
    {
        $tasks = $this->taskService->getTasks(
            $request->user(),
            $request->validate([
                'status' => 'sometimes|in:todo,in-progress,done',
                'priority' => 'sometimes|in:low,medium,high',
                'per_page' => 'sometimes|integer|min:1|max:100',
                'page' => 'sometimes|integer|min:1',
            ])
        );

        return response()->json([
            'success' => true,
            'data' => $tasks
        ], 200);
    }

    
    public function store(StoreTaskRequest $request)
    {
        $task = $this->taskService->createTask(
            $request->user(),
            $request->validated()
        );

        return response()->json([
            'success' => true,
            'message' => 'Task created successfully',
            'data' => $task
        ], 201);
    }

    
    public function show(Request $request, int $id)
    {
        $task = $this->taskService->findTask(
            $request->user(),
            $id
        );

        return response()->json([
            'success' => true,
            'data' => $task
        ], 200);
    }

   
    public function update(
        UpdateTaskRequest $request,
        int $id
    ) {
        $task = $this->taskService->updateTask(
            $request->user(),
            $id,
            $request->validated()
        );

        return response()->json([
            'success' => true,
            'message' => 'Task updated successfully',
            'data' => $task
        ], 200);
    }

    
    public function destroy(Request $request, int $id)
    {
        $this->taskService->deleteTask(
            $request->user(),
            $id
        );

        return response()->json([
            'success' => true,
            'message' => 'Task deleted successfully'
        ], 200);
    }
}
