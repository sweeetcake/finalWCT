<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Favorite;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class FavoriteController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $favorites = Favorite::with('cake')
            ->where('user_id', $request->user()->id)
            ->latest()
            ->get();

        return response()->json($favorites);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'cake_id' => ['required', 'integer', 'exists:cakes,id'],
        ]);

        $favorite = Favorite::firstOrCreate([
            'user_id' => $request->user()->id,
            'cake_id' => $validated['cake_id'],
        ]);

        return response()->json([
            'message' => 'Added to favorites.',
            'favorite' => $favorite->load('cake'),
        ], 201);
    }

    public function destroy(Request $request, string $id): JsonResponse
    {
        $favorite = Favorite::where('user_id', $request->user()->id)->findOrFail($id);
        $favorite->delete();

        return response()->json([
            'message' => 'Removed from favorites.',
        ]);
    }
}
