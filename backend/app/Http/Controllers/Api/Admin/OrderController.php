<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Notification;
use App\Models\Order;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class OrderController extends Controller
{
    public function index(): JsonResponse
    {
        $orders = Order::with(['items', 'user:id,name,email'])
            ->latest()
            ->get();

        return response()->json($orders);
    }

    public function show(string $id): JsonResponse
    {
        $order = Order::with(['items', 'user:id,name,email'])->findOrFail($id);

        return response()->json($order);
    }

    public function updateStatus(Request $request, string $id): JsonResponse
    {
        $order = Order::findOrFail($id);

        $validated = $request->validate([
            'status' => ['required', 'string', Rule::in(['Pending', 'Preparing', 'Delivered', 'Cancelled'])],
            'payment_status' => ['sometimes', 'string', Rule::in(['Unpaid', 'Paid', 'Refunded'])],
        ]);

        $order->update($validated);

        Notification::create([
            'user_id' => $order->user_id,
            'target' => 'user',
            'title' => 'Order status updated',
            'message' => "Your order #{$order->id} is now {$order->status}.",
            'is_read' => false,
        ]);

        return response()->json([
            'message' => 'Order updated successfully.',
            'order' => $order->load('items'),
        ]);
    }
}
