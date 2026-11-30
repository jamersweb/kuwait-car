<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Staff account
    |--------------------------------------------------------------------------
    |
    | One desk login, seeded from the environment. Leave the password empty
    | in shared env files. The seeder skips the account when either value
    | is missing.
    |
    */

    'name' => env('STAFF_NAME', 'AI Rental Staff'),

    'email' => env('STAFF_EMAIL'),

    'password' => env('STAFF_PASSWORD'),

];
