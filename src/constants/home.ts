import type { HomeCategory } from "../types/home";

export const HOME_CATEGORIES: HomeCategory[] = [
    {
        category: "Classic Pizzas",
        title: "The classics",
        description: "Timeless favourites, one slice at a time.",
        image: "/images/home/classic.webp",
        className: "bg-accent",
        wide: true,
    },
    {
        category: "Vegetarian Pizzas",
        title: "Veggie delights",
        description: "Colourful, fresh and full of flavour.",
        image: "/images/home/vegetarian.webp",
        className: "bg-success/10",
    },
    {
        category: "Meat Lovers",
        title: "Meat lovers",
        description: "Big toppings. Bigger cravings.",
        image: "/images/home/meat-lovers.webp",
        className: "bg-destructive/10",
    },
    {
        category: "Specialty / Gourmet",
        title: "Something special",
        description: "Explore creative gourmet combinations.",
        image: "/images/home/specialty.webp",
        className: "bg-premium/10",
    },
    {
        category: "Sides & Appetizers",
        title: "On the side",
        description: "Little bites worth sharing.",
        image: "/images/home/sides.webp",
        className: "bg-secondary",
    },
    {
        category: "Beverages & Desserts",
        title: "The sweet finish",
        description: "Something refreshing, something sweet.",
        image: "/images/home/drinks-desserts.webp",
        className: "bg-primary/10",
        wide: true,
    },
];