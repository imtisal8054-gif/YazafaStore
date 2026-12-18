<?php
namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Category;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            [
                'name' => 'Hijab Segi Empat',
                'slug' => 'hijab-segi-empat',
                'description' => 'Koleksi hijab segi empat untuk aktivitas sehari-hari.',
            ],
            [
                'name' => 'Pashmina',
                'slug' => 'pashmina',
                'description' => 'Koleksi pashmina dengan berbagai bahan dan warna.',
            ],
            [
                'name' => 'Bergo',
                'slug' => 'bergo',
                'description' => 'Hijab instan yang praktis dan nyaman.',
            ],
            [
                'name' => 'Aksesori Hijab',
                'slug' => 'aksesori-hijab',
                'description' => 'Aksesori pelengkap untuk hijab.',
            ],
        ];

        foreach ($categories as $category) {
    Category::updateOrCreate(
        ['slug' => $category['slug']],
        $category
    );
}
    }
}
