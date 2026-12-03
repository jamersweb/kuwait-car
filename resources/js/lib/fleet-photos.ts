const photos: Record<string, string> = {
    'Lexus LX600 F-Sport': '/images/brand/car-lexus.jpg',
    'Toyota Land Cruiser 300 VXR': '/images/brand/car-cruiser.jpg',
    'Nissan Patrol V8 Platinum': '/images/brand/car-patrol.jpg',
    'Ford Mustang GT': '/images/brand/car-sports.jpg',
    'Toyota Camry': '/images/brand/car-camry.jpg',
    'Nissan Sunny': '/images/brand/car-sunny.jpg',
    'Toyota Hilux': '/images/brand/car-hilux.jpg',
    'Hyundai Staria': '/images/brand/car-staria.jpg',
    'Kia K5': '/images/brand/car-k5.jpg',
};

export function fleetPhoto(name: string): string {
    return photos[name] ?? '/images/brand/car-lexus.jpg';
}

export function knownFleetPhoto(name: string): string | null {
    return photos[name] ?? null;
}

export function kd(amount: string | null): string {
    if (amount === null) {
        return '';
    }

    const value = Number(amount);

    if (Number.isInteger(value)) {
        return String(value);
    }

    return value.toFixed(3).replace(/\.?0+$/, '');
}
