export const formatPrice = (price: number): string => {
    return `৳${price.toLocaleString("en-BD", {
        maximumFractionDigits: 2,
    })}`;
};

export const formatDate = (date: string): string => {
    return new Date(date).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "Asia/Dhaka",
    });
};

export const getTodayInBangladesh = (): string => {
    const bangladeshTime = new Date(Date.now() + 6 * 60 * 60 * 1000);
    return bangladeshTime.toISOString().slice(0, 10);
};

export const formatDeliveryDate = (date: string): string => {
    return new Date(`${date}T00:00:00.000Z`).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
    });
};

export const formatSubscriptionPrice = (priceCents: number, currency: string): string => {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: currency.toUpperCase(),
    }).format(priceCents / 100);
};