"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

const CATEGORIES = [
    "Black Tea",
    "Green Tea",
    "White Tea",
    "Oolong Tea",
    "Herbal Tea",
    "Gift Sets",
];

export function ProductFilters() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") || "");
    const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") || "");

    const handleCategoryChange = (category: string) => {
        const params = new URLSearchParams(searchParams.toString());
        if (params.get("category") === category) {
            params.delete("category");
        } else {
            params.set("category", category);
        }
        router.push(`/products?${params.toString()}`);
    };

    const handlePriceApply = () => {
        const params = new URLSearchParams(searchParams.toString());
        if (minPrice) params.set("minPrice", minPrice);
        else params.delete("minPrice");

        if (maxPrice) params.set("maxPrice", maxPrice);
        else params.delete("maxPrice");

        router.push(`/products?${params.toString()}`);
    };

    const handleSortChange = (value: string) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("sort", value);
        router.push(`/products?${params.toString()}`);
    };

    return (
        <div className="space-y-8">
            <div>
                <h3 className="mb-4 text-lg font-semibold">Sort By</h3>
                <Select onValueChange={handleSortChange} defaultValue={searchParams.get("sort") || "featured"}>
                    <SelectTrigger>
                        <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="featured">Featured</SelectItem>
                        <SelectItem value="newest">Newest Arrivals</SelectItem>
                        <SelectItem value="price-asc">Price: Low to High</SelectItem>
                        <SelectItem value="price-desc">Price: High to Low</SelectItem>
                        <SelectItem value="best-selling">Best Selling</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <Separator />

            <div>
                <h3 className="mb-4 text-lg font-semibold">Categories</h3>
                <div className="flex flex-col gap-2">
                    {CATEGORIES.map((category) => (
                        <Button
                            key={category}
                            variant={searchParams.get("category") === category ? "default" : "ghost"}
                            className="justify-start"
                            onClick={() => handleCategoryChange(category)}
                        >
                            {category}
                        </Button>
                    ))}
                </div>
            </div>

            <Separator />

            <div>
                <h3 className="mb-4 text-lg font-semibold">Price Range</h3>
                <div className="flex items-center gap-2">
                    <div className="grid gap-1.5">
                        <Label htmlFor="min-price">Min</Label>
                        <Input
                            id="min-price"
                            type="number"
                            placeholder="0"
                            value={minPrice}
                            onChange={(e) => setMinPrice(e.target.value)}
                        />
                    </div>
                    <div className="grid gap-1.5">
                        <Label htmlFor="max-price">Max</Label>
                        <Input
                            id="max-price"
                            type="number"
                            placeholder="10000"
                            value={maxPrice}
                            onChange={(e) => setMaxPrice(e.target.value)}
                        />
                    </div>
                </div>
                <Button className="mt-4 w-full" onClick={handlePriceApply}>
                    Apply Price
                </Button>
            </div>
        </div>
    );
}
