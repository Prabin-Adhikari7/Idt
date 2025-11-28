"use client";

import Link from "next/link";
import { useCartStore } from "@/store/useCartStore";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export function CartSummary() {
    const { getCartTotal } = useCartStore();
    const subtotal = getCartTotal();
    const shipping = 100; // Fixed shipping for now
    const total = subtotal + shipping;

    return (
        <div className="rounded-lg border bg-card p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold">Order Summary</h2>

            <div className="space-y-4">
                <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>Rs. {subtotal}</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span>Rs. {shipping}</span>
                </div>

                <Separator />

                <div className="flex justify-between font-medium">
                    <span>Total</span>
                    <span>Rs. {total}</span>
                </div>

                <Link href="/checkout" className="block w-full">
                    <Button className="w-full" size="lg">
                        Proceed to Checkout
                    </Button>
                </Link>

                <div className="text-center text-xs text-muted-foreground">
                    <p>Secure Checkout - SSL Encrypted</p>
                </div>
            </div>
        </div>
    );
}
