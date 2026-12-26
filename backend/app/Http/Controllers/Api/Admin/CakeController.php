<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Cake;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CakeController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(Cake::latest()->get());
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'category' => ['nullable', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'price' => ['required', 'numeric', 'min:0'],
            'image' => ['nullable', 'string', 'max:2048'],
            'is_available' => ['sometimes', 'boolean'],
        ]);

        $cake = Cake::create($validated);

        return response()->json([
            'message' => 'Cake created successfully.',
            'cake' => $cake,
        ], 201);
    }

    public function update(Request $request, string $id): JsonResponse
    {
        $cake = Cake::findOrFail($id);

        $validated = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:255'],
            'category' => ['nullable', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'price' => ['sometimes', 'required', 'numeric', 'min:0'],
            'image' => ['nullable', 'string', 'max:2048'],
            'is_available' => ['sometimes', 'boolean'],
        ]);

        $cake->update($validated);

        return response()->json([
            'message' => 'Cake updated successfully.',
            'cake' => $cake,
        ]);
    }

    public function destroy(string $id): JsonResponse
    {
        $cake = Cake::findOrFail($id);
        $cake->delete();

        return response()->json([
            'message' => 'Cake deleted successfully.',
        ]);
    }
}
