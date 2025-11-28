"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Product } from "@/types";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ProductFilters } from "@/components/product/ProductFilters";
import { PageHeader } from "@/components/common/PageHeader";
import { productsApi } from "@/lib/api/products";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

type SortOption = "newest" | "price-low" | "price-high" | "name";

export default function ProductsPage() {
    const searchParams = useSearchParams();
    const [products, setProducts] = useState<Product[]>([]);
    const [displayProducts, setDisplayProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [sortBy, setSortBy] = useState<SortOption>("newest");

    useEffect(() => {
        async function loadProducts() {
            setLoading(true);
            const category = searchParams.get("category");
            const query = searchParams.get("q");
            const minPrice = searchParams.get("minPrice");
            const maxPrice = searchParams.get("maxPrice");

            let data: Product[];
            if (query) {
                data = await productsApi.search(query);
            } else if (category) {
                data = await productsApi.getByCategory(category);
            } else {
                data = await productsApi.getAll();
            }

            // Apply price filter if present
            if (minPrice || maxPrice) {
                const min = minPrice ? parseFloat(minPrice) : 0;
                const max = maxPrice ? parseFloat(maxPrice) : Infinity;
                data = data.filter((product) => {
                    const price = product.salePrice || product.price;
                    return price >= min && price <= max;
                });
            }

            setProducts(data);
            setDisplayProducts(data);
            setLoading(false);
        }

        loadProducts();
    }, [searchParams]);

    useEffect(() => {
        const sorted = [...displayProducts].sort((a, b) => {
            switch (sortBy) {
                case "price-low":
                    return (a.salePrice || a.price) - (b.salePrice || b.price);
                case "price-high":
                    return (b.salePrice || b.price) - (a.salePrice || a.price);
                case "name":
                    return a.name.localeCompare(b.name);
                case "newest":
                default:
                    return a.isNew === b.isNew ? 0 : a.isNew ? -1 : 1;
            }
        });
        setDisplayProducts(sorted);
    }, [sortBy]);

    return (
        <div>
            <PageHeader
                title="Our Tea Collection"
                description="Explore our premium selection of handcrafted teas from the Himalayas"
            />

            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
                    {/* Filters Sidebar */}
                    <aside className="lg:col-span-1">
                        <ProductFilters />
                    </aside>

                    {/* Products Grid */}
                    <div className="lg:col-span-3">
                        <div className="mb-6 flex items-center justify-between">
                            <p className="text-sm text-muted-foreground">
                                {loading ? (
                                    "Loading products..."
                                ) : (
                                    <>
                                        Showing <span className="font-medium">{displayProducts.length}</span> of{" "}
                                        <span className="font-medium">{products.length}</span> products
                                    </>
                                )}
                            </p>
                            <Select value={sortBy} onValueChange={(value) => setSortBy(value as SortOption)}>
                                <SelectTrigger className="w-[180px]">
                                    <SelectValue placeholder="Sort by" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="newest">Newest First</SelectItem>
                                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                                    <SelectItem value="name">Name: A to Z</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        {loading ? (
                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                {[...Array(6)].map((_, i) => (
                                    <div key={i} className="h-96 animate-pulse rounded-lg bg-muted"></div>
                                ))}
                            </div>
                        ) : displayProducts.length > 0 ? (
                            <ProductGrid products={displayProducts} />
                        ) : (
                            <div className="py-12 text-center">
                                <p className="text-lg text-muted-foreground">No products found</p>
                                <p className="text-sm text-muted-foreground mt-2">
                                    Try adjusting your filters or search query
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
