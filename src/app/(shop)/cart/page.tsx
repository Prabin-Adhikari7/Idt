"use client";

import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { CartItem } from "@/components/cart/CartItem";
import { CartSummary } from "@/components/cart/CartSummary";
import { EmptyCart } from "@/components/cart/EmptyCart";
import { PageHeader } from "@/components/common/PageHeader";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function CartPage() {
    const { items, clearCart } = useCartStore();

    if (items.length === 0) {
        return <EmptyCart />;
    }

    return (
        <div>
            <PageHeader
                title="Shopping Cart"
                description={`You have ${items.length} ${items.length === 1 ? "item" : "items"} in your cart`}
            />

            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                    {/* Cart Items */}
                    <div className="lg:col-span-2">
                        <div className="rounded-lg border bg-card shadow-sm">
                            <div className="flex items-center justify-between border-b p-4 sm:p-6">
                                <h2 className="text-lg font-semibold">Cart Items</h2>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={clearCart}
                                    className="text-muted-foreground hover:text-destructive"
                                >
                                    Clear Cart
                                </Button>
                            </div>
                            <div className="divide-y">
                                {items.map((item) => (
                                    <div key={item.id} className="px-4 sm:px-6">
                                        <CartItem item={item} />
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="mt-6">
                            <Button asChild variant="outline" className="gap-2">
                                <Link href="/products">
                                    <ShoppingBag className="h-4 w-4" />
                                    Continue Shopping
                                </Link>
                            </Button>
                        </div>
                    </div>

                    {/* Cart Summary */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-4">
                            <CartSummary />
                            <Separator className="my-4" />
                            <Button asChild className="w-full gap-2" size="lg">
                                <Link href="/checkout">
                                    Proceed to Checkout
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                            </Button>
                            <p className="mt-4 text-center text-sm text-muted-foreground">
                                Taxes and shipping calculated at checkout
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
