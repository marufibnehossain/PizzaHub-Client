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