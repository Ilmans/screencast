<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;
use RuntimeException;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        $admin = config('seeders.admin');
        $email = $admin['email'] ?? null;
        $password = $admin['password'] ?? null;

        if (! is_string($email) || filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
            throw new RuntimeException('Set a valid SEED_ADMIN_EMAIL in .env before seeding the admin account.');
        }

        if (! is_string($password) || Str::length($password) < 12) {
            throw new RuntimeException('Set SEED_ADMIN_PASSWORD in .env to a value at least 12 characters long.');
        }

        $user = User::query()->firstOrNew(['email' => $email]);

        if (! $user->exists) {
            $user->forceFill([
                'name' => $admin['name'],
                'username' => $admin['username'],
                'password' => $password,
                'is_admin' => true,
            ])->save();

            return;
        }

        if (! $user->is_admin) {
            $user->forceFill(['is_admin' => true])->save();
        }
    }
}
