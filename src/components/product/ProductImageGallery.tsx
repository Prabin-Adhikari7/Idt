"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ProductImageGalleryProps {
    images: string[];
    productName: string;
}

export function ProductImageGallery({ images, productName }: ProductImageGalleryProps) {
    const [selectedImage, setSelectedImage] = useState(0);

    // Ensure we have at least one image
    const displayImages = images.length > 0 ? images : ["/images/placeholder-tea.jpg"];

    return (
        <div className="flex flex-col gap-4">
            <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-muted">
                <Image
                    src={displayImages[selectedImage]}
                    alt={productName}
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                />
            </div>
            {displayImages.length > 1 && (
                <div className="flex gap-4 overflow-auto pb-2">
                    {displayImages.map((image, index) => (
                        <button
                            key={index}
                            className={cn(
                                "relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md border-2",
                                selectedImage === index
                                    ? "border-primary"
                                    : "border-transparent opacity-70 hover:opacity-100"
                            )}
                            onClick={() => setSelectedImage(index)}
                        >
                            <Image
                                src={image}
                                alt={`${productName} thumbnail ${index + 1}`}
                                fill
                                className="object-cover"
                                sizes="80px"
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
