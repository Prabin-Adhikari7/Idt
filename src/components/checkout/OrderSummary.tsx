"use client";

import Image from "next/image";
import { useCartStore } from "@/store/useCartStore";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";

export function OrderSummary() {
    const { items, getCartTotal } = useCartStore();
    const subtotal = getCartTotal();
    const shipping = 100;
    const total = subtotal + shipping;

    return (
        <div className="rounded-lg border bg-card p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold">Order Summary</h2>

            <ScrollArea className="h-[300px] pr-4">
                <div className="space-y-4">
                    {items.map((item) => (
                        <div key={item.id} className="flex gap-4">
                            <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-md border bg-muted">
                                <Image
                                    src={item.images[0] || "/images/placeholder-tea.jpg"}
                                    alt={item.name}
                                    fill
                                    className="object-cover"
                                />
                                <span className="absolute right-0 top-0 flex h-5 w-5 -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                                    {item.quantity}
                                </span>
                            </div>
                            <div className="flex flex-1 flex-col justify-center">
                                <span className="text-sm font-medium line-clamp-1">{item.name}</span>
                                <span className="text-sm text-muted-foreground">
                                    Rs. {(item.salePrice || item.price) * item.quantity}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </ScrollArea>

            <Separator className="my-4" />

            <div className="space-y-2">
                <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>Rs. {subtotal}</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span>Rs. {shipping}</span>
                </div>

                <Separator className="my-2" />

                <div className="flex justify-between font-medium text-lg">
                    <span>Total</span>
                    <span>Rs. {total}</span>
                </div>
            </div>
        </div>
    );
}
