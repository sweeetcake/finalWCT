<?php

namespace Database\Seeders;

use App\Models\Cake;
use Illuminate\Database\Seeder;

class CakeSeeder extends Seeder
{
    public function run(): void
    {
        $cakes = [
            ['name' => 'White Chocolate Strawberry', 'category' => 'Fruit', 'price' => 45.00, 'image' => '/images/2.jpg'],
            ['name' => 'Pistachio Matcha Mousse', 'category' => 'Classic', 'price' => 48.00, 'image' => '/images/11.jpg'],
            ['name' => 'Vanilla Salted Caramel', 'category' => 'Classic', 'price' => 42.00, 'image' => '/images/4.jpg'],
            ['name' => 'Dark Chocolate Truffle', 'category' => 'Chocolate', 'price' => 52.00, 'image' => '/images/5.jpg'],
            ['name' => 'Lemon Blueberry Sponge', 'category' => 'Fruit', 'price' => 44.00, 'image' => '/images/6.jpg'],
            ['name' => 'Classic Red Velvet', 'category' => 'Classic', 'price' => 46.00, 'image' => '/images/7.jpg'],
            ['name' => 'Coconut Mango Delight', 'category' => 'Fruit', 'price' => 49.00, 'image' => '/images/8.jpg'],
            ['name' => 'Roasted Hazelnut Praline', 'category' => 'Chocolate', 'price' => 54.00, 'image' => '/images/9.jpg'],
            ['name' => 'Spiced Carrot & Walnut', 'category' => 'Classic', 'price' => 40.00, 'image' => '/images/10.jpg'],
            ['name' => 'Mixed Berry Pavlova Cake', 'category' => 'Fruit', 'price' => 47.00, 'image' => '/images/22.jpg'],
            ['name' => 'Classic Vanilla Bean', 'category' => 'Classic', 'price' => 38.00, 'image' => '/images/1.jpg'],
            ['name' => 'Strawberry Shortcake', 'category' => 'Fruit', 'price' => 44.00, 'image' => '/images/2.jpg'],
            ['name' => 'Mocha Espresso Velvet', 'category' => 'Chocolate', 'price' => 50.00, 'image' => '/images/3.jpg'],
            ['name' => 'Honey Almond Crunch', 'category' => 'Classic', 'price' => 46.00, 'image' => '/images/4.jpg'],
        ];

        foreach ($cakes as $cake) {
            Cake::firstOrCreate(
                ['name' => $cake['name']],
                $cake + ['is_available' => true]
            );
        }
    }
}
