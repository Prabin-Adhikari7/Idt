"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, Heart } from "lucide-react";
import { Product } from "@/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";

interface ProductCardProps {
    product: Product;
    className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
    const { addItem } = useCartStore();
    const { toggleItem, isInWishlist } = useWishlistStore();
    const inWishlist = isInWishlist(product.id);

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        addItem(product);
    };

    const handleToggleWishlist = (e: React.MouseEvent) => {
        e.preventDefault();
        toggleItem(product);
    };

    return (
        <Card className={cn("group overflow-hidden rounded-lg border-0 shadow-none transition-all hover:shadow-md", className)}>
            <div className="relative aspect-square overflow-hidden bg-muted">
                <Link href={`/products/${product.slug}`}>
                    <Image
                        src={product.images[0] || "/images/placeholder-tea.jpg"}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                </Link>
                {product.isNew && (
                    <Badge className="absolute left-2 top-2 bg-primary text-primary-foreground">
                        New
                    </Badge>
                )}
                {product.salePrice && (
                    <Badge variant="destructive" className="absolute right-2 top-2">
                        Sale
                    </Badge>
                )}
                <div className="absolute bottom-2 right-2 flex gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                    <Button
                        size="icon"
                        variant="secondary"
                        className="h-8 w-8 rounded-full"
                        onClick={handleToggleWishlist}
                    >
                        <Heart className={cn("h-4 w-4", inWishlist && "fill-current text-red-500")} />
                        <span className="sr-only">
                            {inWishlist ? "Remove from wishlist" : "Add to wishlist"}
                        </span>
                    </Button>
                    <Button
                        size="icon"
                        className="h-8 w-8 rounded-full"
                        onClick={handleAddToCart}
                        disabled={product.stock === 0}
                    >
                        <ShoppingCart className="h-4 w-4" />
                        <span className="sr-only">Add to cart</span>
                    </Button>
                </div>
            </div>
            <CardContent className="p-4">
                <div className="mb-2 text-xs text-muted-foreground uppercase tracking-wider">
                    {product.category}
                </div>
                <Link href={`/products/${product.slug}`} className="hover:underline">
                    <h3 className="line-clamp-1 text-lg font-medium font-serif">{product.name}</h3>
                </Link>
                <div className="mt-2 flex items-center gap-2">
                    {product.salePrice ? (
                        <>
                            <span className="text-lg font-bold text-primary">
                                Rs. {product.salePrice}
                            </span>
                            <span className="text-sm text-muted-foreground line-through">
                                Rs. {product.price}
                            </span>
                        </>
                    ) : (
                        <span className="text-lg font-bold text-primary">
                            Rs. {product.price}
                        </span>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}

