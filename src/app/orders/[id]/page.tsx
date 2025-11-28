import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight, Package, MapPin, CreditCard, Truck, CheckCircle2, Clock } from "lucide-react";
import { ordersApi } from "@/lib/api/orders";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Order } from "@/types";

interface OrderDetailPageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function OrderDetailPage(props: OrderDetailPageProps) {
    const params = await props.params;
    const order = await ordersApi.getById(params.id);

    if (!order) {
        notFound();
    }

    const subtotal = order.items.reduce(
        (sum, item) => sum + (item.salePrice || item.price) * item.quantity,
        0
    );
    const shipping = 100;

    return (
        <div>
            {/* Breadcrumb */}
            <div className="border-b bg-muted/30">
                <div className="container mx-auto px-4 py-4">
                    <nav className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Link href="/" className="hover:text-foreground transition-colors">
                            Home
                        </Link>
                        <ChevronRight className="h-4 w-4" />
                        <Link href="/orders" className="hover:text-foreground transition-colors">
                            Orders
                        </Link>
                        <ChevronRight className="h-4 w-4" />
                        <span className="font-medium text-foreground">{order.id}</span>
                    </nav>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                {/* Order Header */}
                <div className="mb-8">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h1 className="text-3xl font-bold font-serif mb-2">Order Details</h1>
                            <p className="text-muted-foreground">Order ID: {order.id}</p>
                        </div>
                        <div className="flex gap-2">
                            <OrderStatusBadge status={order.status} />
                            <PaymentStatusBadge status={order.paymentStatus} />
                        </div>
                    </div>
                </div>

                <div className="grid gap-8 lg:grid-cols-3">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Order Timeline */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Order Status</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <OrderTimeline order={order} />
                            </CardContent>
                        </Card>

                        {/* Order Items */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Order Items</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {order.items.map((item) => (
                                        <div key={item.id}>
                                            <div className="flex gap-4">
                                                <div className="flex h-20 w-20 items-center justify-center rounded-md border bg-muted shrink-0">
                                                    <Package className="h-8 w-8 text-muted-foreground" />
                                                </div>
                                                <div className="flex-1">
                                                    <Link
                                                        href={`/products/${item.slug}`}
                                                        className="font-medium hover:underline line-clamp-2"
                                                    >
                                                        {item.name}
                                                    </Link>
                                                    <p className="text-sm text-muted-foreground mt-1">
                                                        {item.category}
                                                    </p>
                                                    <div className="mt-2 flex items-center gap-4 text-sm">
                                                        <span className="text-muted-foreground">
                                                            Qty: {item.quantity}
                                                        </span>
                                                        <span className="text-muted-foreground">
                                                            Price: Rs. {item.salePrice || item.price}
                                                        </span>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-semibold">
                                                        Rs. {(item.salePrice || item.price) * item.quantity}
                                                    </p>
                                                </div>
                                            </div>
                                            <Separator className="mt-4" />
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Order Summary */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Order Summary</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Subtotal</span>
                                        <span>Rs. {subtotal}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Shipping</span>
                                        <span>Rs. {shipping}</span>
                                    </div>
                                    <Separator />
                                    <div className="flex justify-between font-semibold">
                                        <span>Total</span>
                                        <span className="text-primary">Rs. {order.totalAmount}</span>
                                    </div>
                                </div>

                                <Separator />

                                <div className="space-y-2 text-sm">
                                    <p className="font-medium">Order Date</p>
                                    <p className="text-muted-foreground">
                                        {new Date(order.createdAt).toLocaleDateString("en-US", {
                                            year: "numeric",
                                            month: "long",
                                            day: "numeric",
                                            hour: "2-digit",
                                            minute: "2-digit",
                                        })}
                                    </p>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Shipping Address */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <MapPin className="h-5 w-5" />
                                    Shipping Address
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-1 text-sm">
                                <p className="font-medium">{order.shippingAddress.fullName}</p>
                                <p className="text-muted-foreground">{order.shippingAddress.streetAddress}</p>
                                <p className="text-muted-foreground">
                                    {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}
                                </p>
                                <p className="text-muted-foreground">{order.shippingAddress.phone}</p>
                                <p className="text-muted-foreground">{order.shippingAddress.email}</p>
                            </CardContent>
                        </Card>

                        {/* Payment Info */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <CreditCard className="h-5 w-5" />
                                    Payment Information
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Method</span>
                                    <span className="font-medium uppercase">{order.paymentMethod}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Status</span>
                                    <PaymentStatusBadge status={order.paymentStatus} />
                                </div>
                            </CardContent>
                        </Card>

                        {/* Actions */}
                        <div className="space-y-2">
                            <Button className="w-full" variant="outline" asChild>
                                <Link href="/orders">Back to Orders</Link>
                            </Button>
                            <Button className="w-full" variant="outline">
                                Download Invoice
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function OrderTimeline({ order }: { order: Order }) {
    const steps = [
        {
            status: "pending",
            label: "Order Placed",
            icon: CheckCircle2,
            completed: true,
        },
        {
            status: "processing",
            label: "Processing",
            icon: Clock,
            completed: order.status !== "pending",
        },
        {
            status: "shipped",
            label: "Shipped",
            icon: Truck,
            completed: order.status === "shipped" || order.status === "delivered",
        },
        {
            status: "delivered",
            label: "Delivered",
            icon: Package,
            completed: order.status === "delivered",
        },
    ];

    return (
        <div className="space-y-4">
            {steps.map((step, index) => {
                const Icon = step.icon;
                const isActive = order.status === step.status;
                const isCompleted = step.completed;

                return (
                    <div key={step.status} className="flex gap-4">
                        <div className="flex flex-col items-center">
                            <div
                                className={`flex h-10 w-10 items-center justify-center rounded-full ${isCompleted
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-muted text-muted-foreground"
                                    }`}
                            >
                                <Icon className="h-5 w-5" />
                            </div>
                            {index < steps.length - 1 && (
                                <div
                                    className={`h-12 w-0.5 ${isCompleted ? "bg-primary" : "bg-muted"
                                        }`}
                                />
                            )}
                        </div>
                        <div className="flex-1 pb-8">
                            <p className={`font-medium ${isActive ? "text-primary" : ""}`}>
                                {step.label}
                            </p>
                            {isActive && (
                                <p className="text-sm text-muted-foreground mt-1">
                                    Current status
                                </p>
                            )}
                        </div>
                    </div>
                );
            })}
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
