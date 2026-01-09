<?php

namespace Database\Seeders;

use App\Models\Product;
use Database\Factories\ProductFactory;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     *
     * @return void
     */
    public function run()
    {
        // \App\Models\User::factory(10)->create();
        // Product::factory(50)->create();
        Product::insert([
            ['name' => 'Laptop', 'price' => 49999, 'stock' => 10],
            ['name' => 'Mouse', 'price' => 599, 'stock' => 30],
            ['name' => 'Keyboard', 'price' => 1299, 'stock' => 15],
        ]);
    }
}
