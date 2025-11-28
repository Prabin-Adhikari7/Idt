import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";

export function EmptyCart() {
    return (
        <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-muted">
                <ShoppingBag className="h-12 w-12 text-muted-foreground" />
            </div>
            <h2 className="mb-2 text-2xl font-bold font-serif">Your cart is empty</h2>
            <p className="mb-8 text-muted-foreground">
                Looks like you haven't added any teas to your cart yet.
            </p>
            <Link href="/products">
                <Button size="lg">Start Shopping</Button>
            </Link>
        </div>
    );
}
