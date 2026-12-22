<?php

namespace Database\Seeders;

use App\Models\PackagePrice;
use Illuminate\Database\Seeder;

class PackagePricesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {

        $packagePrices = [
            [
                'name' => 'Basic',
                'price' => 100000,
                'duration_months' => 1,
                'description' => 'Basic package',
            ],
            [
                'name' => 'Standard',
                'price' => 200000,
                'duration_months' => 3,
                'description' => 'Standard package',
            ],
            [
                'name' => 'Premium',
                'price' => 300000,
                'duration_months' => 6,
                'description' => 'Premium package',
            ],
        ];

        foreach ($packagePrices as $packagePrice) {
            PackagePrice::updateOrCreate(
                ['name' => $packagePrice['name']],
                $packagePrice
            );
        }
    }
}
