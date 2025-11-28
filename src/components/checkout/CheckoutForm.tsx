"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Address } from "@/types";
import { useCartStore } from "@/store/useCartStore";
import { AddressForm } from "./AddressForm";
import { OrderSummary } from "./OrderSummary";
import { PaymentButton } from "./PaymentButton";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function CheckoutForm() {
    const router = useRouter();
    const { getCartTotal, clearCart } = useCartStore();
    const [shippingAddress, setShippingAddress] = useState<Address | null>(null);
    const [step, setStep] = useState<"address" | "payment">("address");

    const total = getCartTotal() + 100; // Including shipping

    const handleAddressSubmit = (data: Address) => {
        setShippingAddress(data);
        setStep("payment");
    };

    const handlePaymentSuccess = async () => {
        try {
            // Simulate payment initiation
            // In a real app, you would call initiatePayment here
            // const response = await initiatePayment({
            //     amount: total,
            //     productDetails: cartItems.map(item => ({
            //         productId: item.id,
            //         productName: item.name,
            //         quantity: item.quantity
            //     }))
            // });

            // For now, we'll just simulate a successful redirect
            // as the actual payment gateway integration would happen here
            clearCart();
            router.push("/payment/success");
        } catch (error) {
            console.error("Payment failed:", error);
            router.push("/payment/failed");
        }
    };

    const handlePaymentError = () => {
        router.push("/payment/failed");
    };

    return (
        <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
                <Tabs value={step} onValueChange={(value) => setStep(value as "address" | "payment")}>
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="address">Shipping Address</TabsTrigger>
                        <TabsTrigger value="payment" disabled={!shippingAddress}>
                            Payment
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="address" className="mt-6">
                        <div className="rounded-lg border bg-card p-6 shadow-sm">
                            <h2 className="mb-4 text-lg font-semibold">Shipping Information</h2>
                            <AddressForm onSubmit={handleAddressSubmit} defaultValues={shippingAddress || undefined} />
                        </div>
                    </TabsContent>

                    <TabsContent value="payment" className="mt-6">
                        <div className="rounded-lg border bg-card p-6 shadow-sm">
                            <h2 className="mb-4 text-lg font-semibold">Payment Method</h2>

                            {shippingAddress && (
                                <div className="mb-6 rounded-md bg-muted p-4 text-sm">
                                    <p className="font-medium mb-2">Shipping to:</p>
                                    <p>{shippingAddress.fullName}</p>
                                    <p>{shippingAddress.streetAddress}</p>
                                    <p>{shippingAddress.city}, {shippingAddress.state} {shippingAddress.zipCode}</p>
                                    <p>{shippingAddress.phone}</p>
                                </div>
                            )}

                            <Separator className="my-6" />

                            <div className="space-y-4">
                                <p className="text-sm text-muted-foreground">
                                    You will be redirected to eSewa to complete your payment securely.
                                </p>
                                <PaymentButton
                                    amount={total}
                                    onSuccess={handlePaymentSuccess}
                                    onError={handlePaymentError}
                                />
                            </div>
                        </div>
                    </TabsContent>
                </Tabs>
            </div>

            <div className="lg:col-span-1">
                <OrderSummary />
            </div>
        </div>
    );
}
