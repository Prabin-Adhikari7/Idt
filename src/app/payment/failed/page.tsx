import Link from "next/link";
import { XCircle, RefreshCcw, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function PaymentFailedPage() {
    return (
        <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center px-4 py-16">
            <Card className="mx-auto max-w-md w-full p-8 text-center">
                <div className="mb-6 flex justify-center">
                    <div className="rounded-full bg-red-100 p-6 dark:bg-red-900/30">
                        <XCircle className="h-12 w-12 text-red-600 dark:text-red-400" />
                    </div>
                </div>

                <h1 className="mb-2 text-2xl font-bold text-red-600 dark:text-red-400">
                    Payment Failed
                </h1>
                <p className="mb-6 text-muted-foreground">
                    We couldn't process your payment. This might be due to a network error or insufficient funds. Please try again.
                </p>

                <div className="flex flex-col gap-3 sm:flex-row">
                    <Button asChild className="w-full sm:w-auto flex-1">
                        <Link href="/checkout">
                            <RefreshCcw className="mr-2 h-4 w-4" />
                            Try Again
                        </Link>
                    </Button>
                    <Button asChild variant="outline" className="w-full sm:w-auto flex-1">
                        <Link href="/cart">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to Cart
                        </Link>
                    </Button>
                </div>
            </Card>
        </div>
    );
}
