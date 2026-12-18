<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Product;
use App\Models\Category;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $products = [
            [
                'category' => 'hijab-segi-empat',
                'name' => 'Hijab Voal Premium',
                'slug' => 'hijab-voal-premium',
                'description' => 'Hijab voal premium yang ringan dan nyaman.',
                'price' => 35000,
                'stock' => 20,
            ],
            [
                'category' => 'hijab-segi-empat',
                'name' => 'Hijab Paris Polos',
                'slug' => 'hijab-paris-polos',
                'description' => 'Hijab paris polos untuk sehari-hari.',
                'price' => 25000,
                'stock' => 15,
            ],
            [
                'category' => 'pashmina',
                'name' => 'Pashmina Ceruty Babydoll',
                'slug' => 'pashmina-ceruty-babydoll',
                'description' => 'Pashmina ceruty dengan tekstur lembut.',
                'price' => 45000,
                'stock' => 12,
            ],
            [
                'category' => 'pashmina',
                'name' => 'Pashmina Kaos Premium',
                'slug' => 'pashmina-kaos-premium',
                'description' => 'Pashmina berbahan kaos yang elastis.',
                'price' => 40000,
                'stock' => 0,
            ],
            [
                'category' => 'bergo',
                'name' => 'Bergo Maryam',
                'slug' => 'bergo-maryam',
                'description' => 'Hijab instan praktis untuk sehari-hari.',
                'price' => 30000,
                'stock' => 10,
            ],
            [
                'category' => 'aksesori-hijab',
                'name' => 'Ciput Rajut',
                'slug' => 'ciput-rajut',
                'description' => 'Ciput rajut nyaman untuk hijab.',
                'price' => 15000,
                'stock' => 25,
            ],
        ];

        foreach ($products as $item) {
            $category = Category::where(
                'slug',
                $item['category']
            )->first();

            if ($category) {
                Product::create([
                    'category_id' => $category->id,
                    'name' => $item['name'],
                    'slug' => $item['slug'],
                    'description' => $item['description'],
                    'price' => $item['price'],
                    'image' => null,
                    'stock' => $item['stock'],
                    'is_active' => true,
                ]);
            }
        }
    }
}
