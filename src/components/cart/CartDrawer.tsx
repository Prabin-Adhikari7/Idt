"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
    SheetFooter,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { CartItem } from "./CartItem";
import { EmptyCart } from "./EmptyCart";

export function CartDrawer() {
    const { items, getCartTotal, getItemCount } = useCartStore();
    const itemCount = getItemCount();
    const total = getCartTotal();

    return (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                    <ShoppingBag className="h-5 w-5" />
                    <span className="sr-only">Cart</span>
                    {itemCount > 0 && (
                        <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
                            {itemCount}
                        </span>
                    )}
                </Button>
            </SheetTrigger>
            <SheetContent className="flex w-full flex-col pr-0 sm:max-w-lg">
                <SheetHeader className="px-1">
                    <SheetTitle>Cart ({itemCount})</SheetTitle>
                </SheetHeader>

                {items.length > 0 ? (
                    <>
                        <ScrollArea className="flex-1 pr-4">
                            <div className="flex flex-col gap-4 divide-y">
                                {items.map((item) => (
                                    <CartItem key={item.id} item={item} />
                                ))}
                            </div>
                        </ScrollArea>

                        <div className="space-y-4 pr-6 pt-4">
                            <Separator />
                            <div className="flex items-center justify-between text-base font-medium">
                                <span>Total</span>
                                <span>Rs. {total}</span>
                            </div>
                            <SheetFooter>
                                <Link href="/cart" className="w-full">
                                    <Button className="w-full" size="lg">
                                        View Cart
                                    </Button>
                                </Link>
                                <Link href="/checkout" className="w-full mt-2">
                                    <Button variant="outline" className="w-full" size="lg">
                                        Checkout
                                    </Button>
                                </Link>
                            </SheetFooter>
                        </div>
                    </>
                ) : (
                    <div className="flex h-full flex-col items-center justify-center space-y-2 pr-6">
                        <ShoppingBag className="h-12 w-12 text-muted-foreground" />
                        <span className="text-lg font-medium text-muted-foreground">
                            Your cart is empty
                        </span>
                        <Link href="/products">
                            <Button variant="link">Start Shopping</Button>
                        </Link>
                    </div>
                )}
            </SheetContent>
        </Sheet>
    );
}
