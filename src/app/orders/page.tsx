"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Package, Eye, ChevronRight } from "lucide-react";
import { Order } from "@/types";
import { ordersApi } from "@/lib/api/orders";
import { PageHeader } from "@/components/common/PageHeader";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

export default function OrdersPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadOrders() {
            setLoading(true);
            const data = await ordersApi.getAll();
            // Sort by date, newest first
            const sorted = data.sort((a, b) =>
                new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
            );
            setOrders(sorted);
            setLoading(false);
        }

        loadOrders();
    }, []);

    if (loading) {
        return (
            <div>
                <PageHeader title="Order History" description="View your past orders" />
                <div className="container mx-auto px-4 py-8">
                    <div className="space-y-4">
                        {[...Array(3)].map((_, i) => (
                            <div key={i} className="h-48 animate-pulse rounded-lg bg-muted"></div>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    if (orders.length === 0) {
        return (
            <div>
                <PageHeader title="Order History" description="View your past orders" />
                <div className="container mx-auto px-4 py-16">
                    <div className="mx-auto max-w-md text-center">
                        <div className="mb-6 flex justify-center">
                            <div className="rounded-full bg-muted p-6">
                                <Package className="h-12 w-12 text-muted-foreground" />
                            </div>
                        </div>
                        <h2 className="mb-2 text-2xl font-bold">No Orders Yet</h2>
                        <p className="mb-6 text-muted-foreground">
                            You haven't placed any orders yet. Start shopping to see your order history here.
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
                title="Order History"
                description={`You have ${orders.length} ${orders.length === 1 ? "order" : "orders"}`}
            />

            <div className="container mx-auto px-4 py-8">
                <div className="space-y-4">
                    {orders.map((order) => (
                        <Card key={order.id} className="overflow-hidden">
                            <div className="p-6">
                                {/* Order Header */}
                                <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                                    <div>
                                        <div className="flex items-center gap-3">
                                            <h3 className="text-lg font-semibold">Order {order.id}</h3>
                                            <OrderStatusBadge status={order.status} />
                                        </div>
                                        <p className="text-sm text-muted-foreground mt-1">
                                            Placed on {new Date(order.createdAt).toLocaleDateString("en-US", {
                                                year: "numeric",
                                                month: "long",
                                                day: "numeric",
                                            })}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <PaymentStatusBadge status={order.paymentStatus} />
                                        <Button asChild variant="outline" size="sm">
                                            <Link href={`/orders/${order.id}`} className="gap-2">
                                                <Eye className="h-4 w-4" />
                                                View Details
                                            </Link>
                                        </Button>
                                    </div>
                                </div>

                                <Separator className="my-4" />

                                {/* Order Items */}
                                <div className="space-y-3">
                                    {order.items.map((item) => (
                                        <div key={item.id} className="flex items-center gap-4">
                                            <div className="flex h-16 w-16 items-center justify-center rounded-md border bg-muted">
                                                <Package className="h-6 w-6 text-muted-foreground" />
                                            </div>
                                            <div className="flex-1">
                                                <Link
                                                    href={`/products/${item.slug}`}
                                                    className="font-medium hover:underline line-clamp-1"
                                                >
                                                    {item.name}
                                                </Link>
                                                <p className="text-sm text-muted-foreground">
                                                    Quantity: {item.quantity} × Rs. {item.salePrice || item.price}
                                                </p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-medium">
                                                    Rs. {(item.salePrice || item.price) * item.quantity}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <Separator className="my-4" />

                                {/* Order Summary */}
                                <div className="flex items-center justify-between">
                                    <div className="text-sm text-muted-foreground">
                                        <p>Payment: {order.paymentMethod.toUpperCase()}</p>
                                        <p>Ship to: {order.shippingAddress.city}, {order.shippingAddress.state}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm text-muted-foreground">Total Amount</p>
                                        <p className="text-xl font-bold text-primary">Rs. {order.totalAmount}</p>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}

function OrderStatusBadge({ status }: { status: Order["status"] }) {
    const variants: Record<string, { variant: "default" | "secondary" | "destructive" | "outline", label: string, className?: string }> = {
        pending: { variant: "secondary", label: "Pending" },
        processing: { variant: "default", label: "Processing" },
        shipped: { variant: "default", label: "Shipped" },
        delivered: { variant: "default", label: "Delivered", className: "bg-green-600" },
    };

    const config = variants[status];

    return (
        <Badge variant={config.variant} className={config.className}>
            {config.label}
        </Badge>
    );
}

function PaymentStatusBadge({ status }: { status: Order["paymentStatus"] }) {
    const variants: Record<string, { variant: "default" | "secondary" | "destructive" | "outline", label: string, className?: string }> = {
        pending: { variant: "secondary", label: "Payment Pending" },
        paid: { variant: "default", label: "Paid", className: "bg-green-600" },
        failed: { variant: "destructive", label: "Payment Failed" },
    };

    const config = variants[status];

    return (
        <Badge variant={config.variant} className={config.className}>
            {config.label}
        </Badge>
    );
}
