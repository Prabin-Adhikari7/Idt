"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { CartItem as CartItemType } from "@/types";
import { useCartStore } from "@/store/useCartStore";
import { Button } from "@/components/ui/button";

interface CartItemProps {
    item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
    const { updateQuantity, removeItem } = useCartStore();

    return (
        <div className="flex gap-4 py-4">
            <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border bg-muted">
                <Image
                    src={item.images[0] || "/images/placeholder-tea.jpg"}
                    alt={item.name}
                    fill
                    className="object-cover"
                />
            </div>

            <div className="flex flex-1 flex-col justify-between">
                <div className="flex justify-between gap-2">
                    <div>
                        <Link
                            href={`/products/${item.slug}`}
                            className="font-medium hover:underline line-clamp-1"
                        >
                            {item.name}
                        </Link>
                        <p className="text-sm text-muted-foreground">{item.category}</p>
                    </div>
                    <p className="font-medium">
                        Rs. {(item.salePrice || item.price) * item.quantity}
                    </p>
                </div>

                <div className="flex items-center justify-between">
                    <div className="flex items-center rounded-md border h-8">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 rounded-none"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                        >
                            <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-8 text-center text-sm">{item.quantity}</span>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 rounded-none"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            disabled={item.quantity >= item.stock}
                        >
                            <Plus className="h-3 w-3" />
                        </Button>
                    </div>
                    <Button
                        variant="ghost"
                        size="sm"
                        className="text-muted-foreground hover:text-destructive"
                        onClick={() => removeItem(item.id)}
                    >
                        <Trash2 className="h-4 w-4 mr-1" />
                        <span className="sr-only sm:not-sr-only">Remove</span>
                    </Button>
                </div>
            </div>
        </div>
    );
}
