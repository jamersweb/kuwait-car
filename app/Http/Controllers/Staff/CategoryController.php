<?php

namespace App\Http\Controllers\Staff;

use App\Http\Requests\Staff\SaveCategoryRequest;
use App\Models\Category;
use App\Models\Vehicle;
use Illuminate\Http\RedirectResponse;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class CategoryController extends StaffController
{
    public function index(): Response
    {
        return Inertia::render('staff/categories', [
            'categories' => Category::query()
                ->orderBy('name')
                ->get()
                ->map(fn (Category $category): array => [
                    'id' => $category->id,
                    'name' => $category->name,
                    'cars' => Vehicle::query()->where('category', $category->name)->count(),
                ])
                ->all(),
        ]);
    }

    public function store(SaveCategoryRequest $request): RedirectResponse
    {
        Category::query()->create([
            'name' => $request->string('name')->toString(),
        ]);

        return redirect()->route('staff.categories');
    }

    public function destroy(Category $category): RedirectResponse
    {
        if (Vehicle::query()->where('category', $category->name)->exists()) {
            throw ValidationException::withMessages([
                'category' => 'Cars still use '.$category->name.'. Move them before removing the category.',
            ]);
        }

        $category->delete();

        return redirect()->route('staff.categories');
    }
}
