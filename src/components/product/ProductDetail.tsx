"use client";

import { useState } from "react";
import { Minus, Plus, ShoppingCart, Heart, Share2 } from "lucide-react";
import { Product } from "@/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ProductImageGallery } from "./ProductImageGallery";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";
import { cn } from "@/lib/utils";

interface ProductDetailProps {
    product: Product;
}

export function ProductDetail({ product }: ProductDetailProps) {
    const [quantity, setQuantity] = useState(1);
    const { addItem } = useCartStore();
    const { toggleItem, isInWishlist } = useWishlistStore();
    const inWishlist = isInWishlist(product.id);

    const handleQuantityChange = (delta: number) => {
        setQuantity((prev) => Math.max(1, Math.min(product.stock, prev + delta)));
    };

    const handleAddToCart = () => {
        addItem(product, quantity);
    };

    return (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
            <ProductImageGallery images={product.images} productName={product.name} />

            <div className="flex flex-col gap-6">
                <div>
                    <div className="mb-2 flex items-center gap-2">
                        <Badge variant="secondary" className="uppercase tracking-wider">
                            {product.category}
                        </Badge>
                        {product.isNew && <Badge>New Arrival</Badge>}
                        {product.stock <= 5 && product.stock > 0 && (
                            <Badge variant="destructive">Low Stock</Badge>
                        )}
                        {product.stock === 0 && <Badge variant="outline">Out of Stock</Badge>}
                    </div>
                    <h1 className="text-3xl font-bold font-serif sm:text-4xl">{product.name}</h1>
                    <div className="mt-4 flex items-end gap-4">
                        {product.salePrice ? (
                            <>
                                <span className="text-3xl font-bold text-primary">
                                    Rs. {product.salePrice}
                                </span>
                                <span className="text-xl text-muted-foreground line-through">
                                    Rs. {product.price}
                                </span>
                                <Badge variant="destructive">
                                    {Math.round(((product.price - product.salePrice) / product.price) * 100)}% OFF
                                </Badge>
                            </>
                        ) : (
                            <span className="text-3xl font-bold text-primary">
                                Rs. {product.price}
                            </span>
                        )}
                    </div>
                </div>

                <Separator />

                <div className="prose prose-sm text-muted-foreground">
                    <p>{product.description}</p>
                </div>

                {product.attributes && (
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        {Object.entries(product.attributes).map(([key, value]) => (
                            <div key={key} className="flex flex-col">
                                <span className="font-medium capitalize text-foreground">{key}</span>
                                <span className="text-muted-foreground">{value}</span>
                            </div>
                        ))}
                    </div>
                )}

                <Separator />

                <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-4">
                        <span className="font-medium">Quantity</span>
                        <div className="flex items-center rounded-md border">
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-9 w-9 rounded-none"
                                onClick={() => handleQuantityChange(-1)}
                                disabled={quantity <= 1}
                            >
                                <Minus className="h-4 w-4" />
                            </Button>
                            <span className="w-12 text-center text-sm font-medium">{quantity}</span>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-9 w-9 rounded-none"
                                onClick={() => handleQuantityChange(1)}
                                disabled={quantity >= product.stock}
                            >
                                <Plus className="h-4 w-4" />
                            </Button>
                        </div>
                        <span className="text-sm text-muted-foreground">
                            {product.stock} available
                        </span>
                    </div>

                    <div className="flex flex-col gap-2 sm:flex-row">
                        <Button className="flex-1 gap-2" size="lg" onClick={handleAddToCart} disabled={product.stock === 0}>
                            <ShoppingCart className="h-5 w-5" />
                            Add to Cart
                        </Button>
                        <Button
                            variant="outline"
                            size="lg"
                            className="gap-2"
                            onClick={() => toggleItem(product)}
                        >
                            <Heart className={cn("h-5 w-5", inWishlist && "fill-current text-red-500")} />
                            {inWishlist ? "In Wishlist" : "Wishlist"}
                        </Button>
                        <Button variant="ghost" size="icon" className="h-11 w-11 border">
                            <Share2 className="h-5 w-5" />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
