<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;

class CustomerController extends Controller
{
    public function index(): JsonResponse
    {
        $customers = User::where('role', 'customer')
            ->withCount('orders')
            ->latest()
            ->get(['id', 'name', 'email', 'role', 'created_at']);

        return response()->json($customers);
    }

    public function show(string $id): JsonResponse
    {
        $customer = User::where('role', 'customer')
            ->with(['orders.items'])
            ->findOrFail($id, ['id', 'name', 'email', 'role', 'created_at']);

        return response()->json($customer);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', Password::min(8)],
        ]);

        $customer = new User([
            'name' => $validated['name'],
            'email' => strtolower($validated['email']),
            'password' => $validated['password'],
        ]);
        $customer->role = 'customer';
        $customer->save();

        return response()->json([
            'message' => 'Customer created successfully.',
            'customer' => $customer->only(['id', 'name', 'email', 'role', 'created_at']),
        ], 201);
    }

    public function update(Request $request, string $id): JsonResponse
    {
        $customer = User::where('role', 'customer')->findOrFail($id);

        $validated = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:255'],
            'email' => [
                'sometimes',
                'required',
                'string',
                'email',
                'max:255',
                Rule::unique('users', 'email')->ignore($customer->id),
            ],
            'password' => ['nullable', 'string', Password::min(8)],
        ]);

        if (isset($validated['email'])) {
            $validated['email'] = strtolower($validated['email']);
        }
        if (empty($validated['password'])) {
            unset($validated['password']);
        }

        $customer->update($validated);

        return response()->json([
            'message' => 'Customer updated successfully.',
            'customer' => $customer->fresh()->only(['id', 'name', 'email', 'role', 'created_at']),
        ]);
    }

    public function destroy(string $id): JsonResponse
    {
        $customer = User::where('role', 'customer')->findOrFail($id);

        if ($customer->orders()->exists()) {
            return response()->json([
                'message' => 'Cannot delete customer with existing orders.',
            ], 422);
        }

        $customer->delete();

        return response()->json([
            'message' => 'Customer deleted successfully.',
        ]);
    }
}
