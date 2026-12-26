<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Review;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $reviews = Review::with('cake')
            ->where('user_id', $request->user()->id)
            ->latest()
            ->get();

        return response()->json($reviews);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'cake_id' => ['nullable', 'integer', 'exists:cakes,id'],
            'rating' => ['required', 'integer', 'min:1', 'max:5'],
            'message' => ['required', 'string', 'max:1000'],
        ]);

        $review = Review::create([
            'user_id' => $request->user()->id,
            'cake_id' => $validated['cake_id'] ?? null,
            'rating' => $validated['rating'],
            'message' => $validated['message'],
        ]);

        return response()->json([
            'message' => 'Review submitted successfully.',
            'review' => $review->load('cake'),
        ], 201);
    }

    public function update(Request $request, string $id): JsonResponse
    {
        $review = Review::where('user_id', $request->user()->id)->findOrFail($id);

        $validated = $request->validate([
            'rating' => ['sometimes', 'required', 'integer', 'min:1', 'max:5'],
            'message' => ['sometimes', 'required', 'string', 'max:1000'],
        ]);

        $review->update($validated);

        return response()->json([
            'message' => 'Review updated successfully.',
            'review' => $review->load('cake'),
        ]);
    }

    public function destroy(Request $request, string $id): JsonResponse
    {
        $review = Review::where('user_id', $request->user()->id)->findOrFail($id);
        $review->delete();

        return response()->json([
            'message' => 'Review deleted successfully.',
        ]);
    }
}
