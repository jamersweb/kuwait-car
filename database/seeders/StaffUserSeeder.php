<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class StaffUserSeeder extends Seeder
{
    /**
     * Seed the single staff account from the environment.
     */
    public function run(): void
    {
        $email = config('staff.email');
        $password = config('staff.password');

        if (! is_string($email) || $email === '' || ! is_string($password) || $password === '') {
            return;
        }

        User::query()->updateOrCreate(
            ['email' => $email],
            [
                'name' => config('staff.name'),
                'password' => $password,
                'email_verified_at' => now(),
            ],
        );
    }
}
