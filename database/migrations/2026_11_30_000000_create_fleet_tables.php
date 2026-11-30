<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('locations', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->timestamps();
        });

        Schema::create('vehicles', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('category');
            $table->string('transmission');
            $table->unsignedTinyInteger('seats');
            $table->string('fuel');
            $table->string('subtitle');
            $table->decimal('daily_rate', 10, 3);
            $table->decimal('monthly_rate', 10, 3)->nullable();
            $table->unsignedInteger('quantity')->default(0);
            $table->string('photo_path')->nullable();
            $table->timestamps();
        });

        Schema::create('extras', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('code')->unique();
            $table->decimal('daily_price', 10, 3);
            $table->boolean('requires_airport')->default(false);
            $table->timestamps();
        });

        Schema::create('reservations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('vehicle_id')->constrained()->restrictOnDelete();
            $table->foreignId('location_id')->constrained()->restrictOnDelete();
            $table->dateTime('pickup_at');
            $table->dateTime('return_at');
            $table->date('pickup_on');
            $table->date('return_on');
            $table->date('hold_until');
            $table->unsignedSmallInteger('billed_days');
            $table->decimal('daily_rate', 10, 3);
            $table->decimal('extras_total', 10, 3);
            $table->decimal('vat', 10, 3);
            $table->decimal('total', 10, 3);
            $table->string('payment_method')->nullable();
            $table->string('reference')->nullable()->unique();
            $table->string('wizard_token')->nullable()->unique();
            $table->string('status');
            $table->string('driver_name')->nullable();
            $table->string('driver_email')->nullable();
            $table->string('driver_mobile')->nullable();
            $table->string('driver_nationality')->nullable();
            $table->string('age_band')->nullable();
            $table->string('flight_number')->nullable();
            $table->timestamps();

            $table->index(['vehicle_id', 'status', 'pickup_on', 'hold_until']);
        });

        Schema::create('reservation_lines', function (Blueprint $table) {
            $table->id();
            $table->foreignId('reservation_id')->constrained()->cascadeOnDelete();
            $table->string('code');
            $table->string('name');
            $table->decimal('daily_price', 10, 3);
            $table->decimal('line_total', 10, 3);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('reservation_lines');
        Schema::dropIfExists('reservations');
        Schema::dropIfExists('extras');
        Schema::dropIfExists('vehicles');
        Schema::dropIfExists('locations');
    }
};
