<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Cake;
use App\Models\Notification;
use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class OrderController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $orders = Order::with('items')
            ->where('user_id', $request->user()->id)
            ->latest()
            ->get();

        return response()->json($orders);
    }

    public function show(Request $request, string $id): JsonResponse
    {
        $order = Order::with('items')
            ->where('user_id', $request->user()->id)
            ->findOrFail($id);

        return response()->json($order);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'items' => ['required', 'array', 'min:1'],
            'items.*.cake_id' => ['nullable', 'integer', 'exists:cakes,id'],
            'items.*.cake_name' => ['required_without:items.*.cake_id', 'string', 'max:255'],
            'items.*.quantity' => ['required', 'integer', 'min:1', 'max:100'],
            'items.*.details' => ['nullable', 'string', 'max:255'],
            'notes' => ['nullable', 'string', 'max:1000'],
        ]);

        $user = $request->user();

        $order = DB::transaction(function () use ($validated, $user) {
            $totalQuantity = 0;
            $subtotal = 0;
            $preparedItems = [];

            foreach ($validated['items'] as $itemInput) {
                $cake = ! empty($itemInput['cake_id'])
                    ? Cake::where('is_available', true)->findOrFail($itemInput['cake_id'])
                    : Cake::where('is_available', true)->where('name', $itemInput['cake_name'])->firstOrFail();
                $quantity = (int) $itemInput['quantity'];
                $unitPrice = (float) $cake->price;
                $lineTotal = round($unitPrice * $quantity, 2);

                $totalQuantity += $quantity;
                $subtotal += $lineTotal;

                $preparedItems[] = [
                    'cake_id' => $cake->id,
                    'cake_name' => $cake->name,
                    'unit_price' => $unitPrice,
                    'quantity' => $quantity,
                    'line_total' => $lineTotal,
                    'details' => $itemInput['details'] ?? null,
                    'image' => $cake->image,
                ];
            }

            $order = Order::create([
                'user_id' => $user->id,
                'customer_name' => $user->name,
                'customer_email' => $user->email,
                'total_quantity' => $totalQuantity,
                'subtotal' => round($subtotal, 2),
                'status' => 'Pending',
                'payment_status' => 'Unpaid',
                'payment_method' => 'Cash on Delivery',
                'notes' => $validated['notes'] ?? null,
            ]);

            foreach ($preparedItems as $itemData) {
                $order->items()->create($itemData);
            }

            Notification::create([
                'user_id' => $user->id,
                'target' => 'admin',
                'title' => 'New order placed',
                'message' => "Order #{$order->id} from {$user->name} is pending review.",
                'is_read' => false,
            ]);

            return $order->load('items');
        });

        return response()->json([
            'message' => 'Order placed successfully.',
            'order' => $order,
        ], 201);
    }

    public function cancel(Request $request, string $id): JsonResponse
    {
        $order = Order::where('user_id', $request->user()->id)->findOrFail($id);

        if ($order->status !== 'Pending') {
            return response()->json([
                'message' => 'Only pending orders can be cancelled.',
            ], 422);
        }

        $order->update(['status' => 'Cancelled']);

        return response()->json([
            'message' => 'Order cancelled successfully.',
            'order' => $order->load('items'),
        ]);
    }
}
