<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database with luxury curtains, staff and orders.
     */
    public function run(): void
    {
        $this->call([
            CurtainSeeder::class,
            CustomerAndOrderSeeder::class,
        ]);
    }
}
