import type { PublicMenuFilters, PublicMenuSort } from "../types/menu";

export const DEFAULT_PUBLIC_MENU_FILTERS: PublicMenuFilters = {
    search: "",
    category: "all",
    location: "",
    sort: "newest",
};

interface PublicMenuSortOption {
    label: string;
    value: PublicMenuSort;
}

export const PUBLIC_MENU_SORT_OPTIONS: PublicMenuSortOption[] = [
    {
        label: "Newest first",
        value: "newest",
    },
    {
        label: "Price: Low to high",
        value: "price-asc",
    },
    {
        label: "Price: High to low",
        value: "price-desc",
    },
];