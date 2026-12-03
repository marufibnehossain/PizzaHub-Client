"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageOff } from "lucide-react";

interface MenuItemThumbnailProps {
    src?: string;
    alt: string;
    className?: string;
    sizes?: string;
}

export default function MenuItemThumbnail({ src, alt, className = "", sizes = "(max-width: 767px) 96px, 64px" }: MenuItemThumbnailProps) {
    const [failedUrl, setFailedUrl] = useState<string | null>(null);

    const isSupportedImage = (imageUrl?: string): boolean => {
        if (!imageUrl) {
            return false;
        }

        try {
            const url = new URL(imageUrl);
            return (url.protocol === "https:" && url.hostname === "i.ibb.co");
        } catch {
            return false;
        }
    };

    const showImage = src && isSupportedImage(src) && failedUrl !== src;

    return (
        <div className={`relative shrink-0 overflow-hidden rounded-xl bg-secondary ${className}`}>
            {showImage ? (
                <Image
                    src={src}
                    alt={alt}
                    fill
                    sizes={sizes}
                    className="object-cover"
                    onError={() => setFailedUrl(src)}
                />
            ) : (
                <div className="flex size-full items-center justify-center">
                    <ImageOff
                        aria-label="Image unavailable"
                        className="size-6 text-muted-foreground"
                    />
                </div>
            )}
        </div>
    );
}