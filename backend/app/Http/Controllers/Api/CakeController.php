<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Cake;

class CakeController extends Controller
{
    public function index()
    {
        return response()->json(
            Cake::where('is_available', true)->latest()->get()
        );
    }

    public function show(string $id)
    {
        $cake = Cake::where('is_available', true)->findOrFail($id);

        return response()->json($cake);
    }
}
