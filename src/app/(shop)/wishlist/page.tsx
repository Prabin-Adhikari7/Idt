"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { useWishlistStore } from "@/store/useWishlistStore";
import { useCartStore } from "@/store/useCartStore";
import { PageHeader } from "@/components/common/PageHeader";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function WishlistPage() {
    const { items, removeItem, clearWishlist } = useWishlistStore();
    const { addItem } = useCartStore();

    const handleMoveToCart = (productId: string) => {
        const product = items.find((item) => item.id === productId);
        if (product) {
            addItem(product);
            removeItem(productId);
        }
    };

    if (items.length === 0) {
        return (
            <div>
                <PageHeader title="Wishlist" description="Your saved items" />
                <div className="container mx-auto px-4 py-16">
                    <div className="mx-auto max-w-md text-center">
                        <div className="mb-6 flex justify-center">
                            <div className="rounded-full bg-muted p-6">
                                <Heart className="h-12 w-12 text-muted-foreground" />
                            </div>
                        </div>
                        <h2 className="mb-2 text-2xl font-bold">Your Wishlist is Empty</h2>
                        <p className="mb-6 text-muted-foreground">
                            Save your favorite teas to your wishlist for easy access later
                        </p>
                        <Button asChild>
                            <Link href="/products">Browse Products</Link>
                        </Button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div>
            <PageHeader
                title="Wishlist"
                description={`You have ${items.length} ${items.length === 1 ? "item" : "items"} in your wishlist`}
            />

            <div className="container mx-auto px-4 py-8">
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-lg font-semibold">Saved Items</h2>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={clearWishlist}
                        className="text-muted-foreground hover:text-destructive"
                    >
                        Clear Wishlist
                    </Button>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {items.map((product) => (
                        <Card key={product.id} className="group overflow-hidden">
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
                            </div>
                            <div className="p-4">
                                <div className="mb-2 text-xs text-muted-foreground uppercase tracking-wider">
                                    {product.category}
                                </div>
                                <Link href={`/products/${product.slug}`} className="hover:underline">
                                    <h3 className="mb-2 line-clamp-1 text-lg font-medium font-serif">
                                        {product.name}
                                    </h3>
                                </Link>
                                <div className="mb-4 flex items-center gap-2">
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
                                <div className="flex gap-2">
                                    <Button
                                        className="flex-1 gap-2"
                                        size="sm"
                                        onClick={() => handleMoveToCart(product.id)}
                                        disabled={product.stock === 0}
                                    >
                                        <ShoppingCart className="h-4 w-4" />
                                        Add to Cart
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => removeItem(product.id)}
                                        className="text-muted-foreground hover:text-destructive"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}
