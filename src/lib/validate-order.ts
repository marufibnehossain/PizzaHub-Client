import { getTodayInBangladesh } from "./format";
import type { OrderFormValues } from "../types/order";

export const validateOrderForm = (values: OrderFormValues): string | null => {
    const { deliveryDate, deliveryAddress, message } = values;

    if (!/^\d{4}-\d{2}-\d{2}$/.test(deliveryDate)) {
        return "Please select a valid delivery date.";
    }

    const parsedDate = new Date(`${deliveryDate}T00:00:00.000Z`);

    if (!Number.isFinite(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== deliveryDate) {
        return "Invalid delivery date.";
    }

    if (deliveryDate < getTodayInBangladesh()) {
        return "Delivery date cannot be in the past.";
    }

    if (deliveryAddress.trim().length < 5 || deliveryAddress.trim().length > 500) {
        return "Delivery address must be between 5 and 500 characters.";
    }

    if (message.trim().length > 500) {
        return "Message cannot exceed 500 characters.";
    }

    return null;
};