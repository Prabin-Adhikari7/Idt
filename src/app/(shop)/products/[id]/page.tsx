import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ProductDetail } from "@/components/product/ProductDetail";
import { ProductGrid } from "@/components/product/ProductGrid";
import { productsApi } from "@/lib/api/products";

interface ProductPageProps {
    params: Promise<{
        id: string;
    }>;
}

export async function generateStaticParams() {
    const products = await productsApi.getAll();
    return products.map((product) => ({
        id: product.slug,
    }));
}

export default async function ProductPage(props: ProductPageProps) {
    const params = await props.params;
    const product = await productsApi.getBySlug(params.id);

    if (!product) {
        notFound();
    }

    // Get related products from the same category
    const allProducts = await productsApi.getAll();
    const relatedProducts = allProducts
        .filter((p) => p.category === product.category && p.id !== product.id)
        .slice(0, 4);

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
                        <Link href="/products" className="hover:text-foreground transition-colors">
                            Products
                        </Link>
                        <ChevronRight className="h-4 w-4" />
                        <Link
                            href={`/products?category=${product.category.toLowerCase().replace(" ", "-")}`}
                            className="hover:text-foreground transition-colors"
                        >
                            {product.category}
                        </Link>
                        <ChevronRight className="h-4 w-4" />
                        <span className="font-medium text-foreground">{product.name}</span>
                    </nav>
                </div>
            </div>

            {/* Product Detail */}
            <div className="container mx-auto px-4 py-8 sm:py-12">
                <ProductDetail product={product} />
            </div>

            {/* Related Products */}
            {relatedProducts.length > 0 && (
                <div className="border-t bg-muted/30">
                    <div className="container mx-auto px-4 py-12 sm:py-16">
                        <h2 className="mb-8 text-2xl font-bold tracking-tight font-serif sm:text-3xl">
                            You May Also Like
                        </h2>
                        <ProductGrid products={relatedProducts} />
                    </div>
                </div>
            )}
        </div>
    );
}
