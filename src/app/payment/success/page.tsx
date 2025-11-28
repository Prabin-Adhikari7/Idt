import Link from "next/link";
import { CheckCircle2, ArrowRight, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function PaymentSuccessPage() {
    return (
        <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center px-4 py-16">
            <Card className="mx-auto max-w-md w-full p-8 text-center">
                <div className="mb-6 flex justify-center">
                    <div className="rounded-full bg-green-100 p-6 dark:bg-green-900/30">
                        <CheckCircle2 className="h-12 w-12 text-green-600 dark:text-green-400" />
                    </div>
                </div>

                <h1 className="mb-2 text-2xl font-bold text-green-600 dark:text-green-400">
                    Payment Successful!
                </h1>
                <p className="mb-6 text-muted-foreground">
                    Thank you for your purchase. Your order has been placed successfully and is being processed.
                </p>

                <div className="mb-8 rounded-lg bg-muted p-4 text-sm">
                    <p className="font-medium">Order ID: ORD-{Date.now().toString().slice(-6)}</p>
                    <p className="text-muted-foreground mt-1">
                        A confirmation email has been sent to your email address.
                    </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                    <Button asChild className="w-full sm:w-auto flex-1">
                        <Link href="/orders">
                            <Package className="mr-2 h-4 w-4" />
                            View Orders
                        </Link>
                    </Button>
                    <Button asChild variant="outline" className="w-full sm:w-auto flex-1">
                        <Link href="/products">
                            Continue Shopping
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            </Card>
        </div>
    );
}
