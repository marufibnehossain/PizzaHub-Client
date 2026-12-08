"use client";

import { useState } from "react";
import MenuItemThumbnail from "./MenuItemThumbnail";

interface ProductImageGalleryProps {
    images: string[];
    itemName: string;
    showReviewNotice?: boolean;
}

export default function ProductImageGallery({ images, itemName, showReviewNotice = false }: ProductImageGalleryProps) {
    const [selectedIndex, setSelectedIndex] = useState<number>(0);
    const selectedImage = images[selectedIndex] || images[0];

    return (
        <section className="space-y-4 rounded-2xl border bg-card p-4 md:p-6">
            <div className="flex items-center justify-between gap-3">
                <h2 className="font-heading text-xl font-semibold">
                    Product images
                </h2>

                <span className="text-xs text-muted-foreground">
                    {images.length} image(s)
                </span>
            </div>

            <MenuItemThumbnail
                src={selectedImage}
                alt={`${itemName} - selected product image`}
                className="aspect-[4/3] w-full"
                sizes="(max-width: 1023px) 100vw, 50vw"
            />

            {images.length > 1 && (
                <div className="flex flex-wrap gap-3">
                    {images.map((image, index) => (
                        <button
                            key={index}
                            type="button"
                            aria-label={`View product image ${index + 1}`}
                            aria-pressed={selectedIndex === index}
                            onClick={() =>
                                setSelectedIndex(index)
                            }
                            className={`cursor-pointer rounded-xl border-2 p-1 transition-colors ${
                                selectedIndex === index
                                    ? "border-primary"
                                    : "border-transparent hover:border-border"
                            }`}
                        >
                            <MenuItemThumbnail
                                src={image}
                                alt={`${itemName} - image ${index + 1}`}
                                className="size-16 sm:size-20"
                                sizes="80px"
                            />
                        </button>
                    ))}
                </div>
            )}

            {showReviewNotice && (
                <p className="text-xs leading-relaxed text-muted-foreground">
                    Inspect all submitted images before
                    approving the menu item.
                </p>
            )}

        </section>
    );
}