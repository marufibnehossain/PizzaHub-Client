import type { MenuCategory } from "./menu";

export interface HomeCategory {
    category: MenuCategory;
    title: string;
    description: string;
    image: string;
    className: string;
    wide?: boolean;
}