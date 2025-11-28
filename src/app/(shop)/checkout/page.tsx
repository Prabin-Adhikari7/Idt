"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/useCartStore";
import { PageHeader } from "@/components/common/PageHeader";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { OrderSummary } from "@/components/checkout/OrderSummary";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function CheckoutPage() {
    const { items } = useCartStore();
    const router = useRouter();

    useEffect(() => {
        if (items.length === 0) {
            router.push("/cart");
        }
    }, [items, router]);

    if (items.length === 0) {
        return (
            <div>
                <PageHeader title="Checkout" description="Complete your order" />
                <div className="container mx-auto px-4 py-16">
                    <div className="mx-auto max-w-md text-center">
                        <div className="mb-6 flex justify-center">
                            <div className="rounded-full bg-muted p-6">
                                <ShoppingBag className="h-12 w-12 text-muted-foreground" />
                            </div>
                        </div>
                        <h2 className="mb-2 text-2xl font-bold">Your Cart is Empty</h2>
                        <p className="mb-6 text-muted-foreground">
                            Add some items to your cart before checking out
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
                title="Checkout"
                description="Complete your order and enjoy premium Himalayan tea"
            />

            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                    {/* Checkout Form */}
                    <div className="lg:col-span-2">
                        <CheckoutForm />
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-4">
                            <OrderSummary />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
