"use client";

import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Order } from "@/types";
import { Separator } from "@/components/ui/separator";

interface OrderReceiptProps {
    order: Order;
}

export function OrderReceipt({ order }: OrderReceiptProps) {
    return (
        <div className="flex flex-col items-center justify-center space-y-6 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600">
                <CheckCircle2 className="h-10 w-10" />
            </div>

            <div className="space-y-2">
                <h1 className="text-3xl font-bold font-serif">Order Confirmed!</h1>
                <p className="text-muted-foreground">
                    Thank you for your purchase. Your order ID is <span className="font-mono font-medium text-foreground">{order.id}</span>
                </p>
            </div>

            <div className="w-full max-w-md rounded-lg border bg-card p-6 text-left shadow-sm">
                <h3 className="mb-4 font-semibold">Order Details</h3>

                <div className="space-y-4 text-sm">
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Date</span>
                        <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Payment Method</span>
                        <span className="uppercase">{order.paymentMethod}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Status</span>
                        <span className="capitalize">{order.status}</span>
                    </div>

                    <Separator />

                    <div className="space-y-2">
                        <span className="font-medium">Shipping Address</span>
                        <div className="text-muted-foreground">
                            <p>{order.shippingAddress.fullName}</p>
                            <p>{order.shippingAddress.streetAddress}</p>
                            <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}</p>
                            <p>{order.shippingAddress.phone}</p>
                        </div>
                    </div>

                    <Separator />

                    <div className="flex justify-between font-bold text-lg">
                        <span>Total Amount</span>
                        <span>Rs. {order.totalAmount}</span>
                    </div>
                </div>
            </div>

            <div className="flex gap-4">
                <Link href="/orders">
                    <Button variant="outline">View Orders</Button>
                </Link>
                <Link href="/products">
                    <Button>Continue Shopping</Button>
                </Link>
            </div>
        </div>
    );
}
