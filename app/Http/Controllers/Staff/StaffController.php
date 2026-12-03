<?php

namespace App\Http\Controllers\Staff;

use App\Http\Controllers\Controller;
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;

abstract class StaffController extends Controller
{
    use AuthorizesRequests;

    /**
     * @param  array<int|string, mixed>  $parameters
     */
    public function callAction(string $method, array $parameters): mixed
    {
        $this->authorize('staff');

        return $this->{$method}(...array_values($parameters));
    }
}
