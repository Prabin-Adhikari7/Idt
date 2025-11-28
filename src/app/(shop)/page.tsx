import Link from "next/link";
import { ArrowRight, Leaf, Award, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductGrid } from "@/components/product/ProductGrid";
import { productsApi } from "@/lib/api/products";

export default async function HomePage() {
    const featuredProducts = await productsApi.getFeatured();

    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-amber-50 dark:from-emerald-950 dark:via-background dark:to-amber-950">
                <div className="container mx-auto px-4 py-20 sm:py-28 lg:py-36">
                    <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-8 items-center">
                        <div className="flex flex-col gap-6">
                            <div className="inline-flex items-center gap-2 rounded-full border bg-background/50 backdrop-blur-sm px-4 py-2 text-sm font-medium w-fit">
                                <Leaf className="h-4 w-4 text-emerald-600" />
                                <span>Premium Himalayan Tea</span>
                            </div>
                            <h1 className="text-4xl font-bold tracking-tight font-serif sm:text-5xl lg:text-6xl">
                                Experience the{" "}
                                <span className="bg-gradient-to-r from-emerald-600 to-amber-600 bg-clip-text text-transparent">
                                    Essence of Ilam
                                </span>
                            </h1>
                            <p className="text-lg text-muted-foreground sm:text-xl max-w-xl">
                                Discover handcrafted teas from the pristine hills of Nepal. Each cup tells a story of tradition, quality, and the rich heritage of Himalayan tea culture.
                            </p>
                            <div className="flex flex-col gap-4 sm:flex-row">
                                <Button asChild size="lg" className="gap-2 group">
                                    <Link href="/products">
                                        Shop Collection
                                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                                    </Link>
                                </Button>
                                <Button asChild variant="outline" size="lg">
                                    <Link href="/about">Our Story</Link>
                                </Button>
                            </div>
                        </div>
                        <div className="relative aspect-square lg:aspect-auto lg:h-[500px]">
                            <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/20 to-amber-400/20 rounded-3xl blur-3xl"></div>
                            <div className="relative h-full rounded-3xl bg-gradient-to-br from-emerald-100 to-amber-100 dark:from-emerald-900/20 dark:to-amber-900/20 border shadow-2xl flex items-center justify-center">
                                <div className="text-center p-8">
                                    <Leaf className="h-32 w-32 mx-auto text-emerald-600 mb-4" />
                                    <p className="text-2xl font-serif font-bold">Pure. Natural. Authentic.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="border-y bg-muted/30">
                <div className="container mx-auto px-4 py-12">
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/20">
                                <Leaf className="h-6 w-6 text-emerald-600" />
                            </div>
                            <div>
                                <h3 className="font-semibold">100% Organic</h3>
                                <p className="text-sm text-muted-foreground">Naturally grown tea</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-900/20">
                                <Award className="h-6 w-6 text-amber-600" />
                            </div>
                            <div>
                                <h3 className="font-semibold">Premium Quality</h3>
                                <p className="text-sm text-muted-foreground">Handpicked selection</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/20">
                                <Truck className="h-6 w-6 text-blue-600" />
                            </div>
                            <div>
                                <h3 className="font-semibold">Free Shipping</h3>
                                <p className="text-sm text-muted-foreground">On orders over Rs. 2000</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Products Section */}
            <section className="py-16 sm:py-20 lg:py-24">
                <div className="container mx-auto px-4">
                    <div className="mb-12 text-center">
                        <h2 className="text-3xl font-bold tracking-tight font-serif sm:text-4xl mb-4">
                            Featured Collection
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            Explore our carefully curated selection of premium teas, each offering a unique taste of the Himalayas.
                        </p>
                    </div>
                    <ProductGrid products={featuredProducts} />
                    <div className="mt-12 text-center">
                        <Button asChild variant="outline" size="lg">
                            <Link href="/products">
                                View All Products
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>

            {/* Category Highlights */}
            <section className="bg-muted/50 py-16 sm:py-20">
                <div className="container mx-auto px-4">
                    <div className="mb-12 text-center">
                        <h2 className="text-3xl font-bold tracking-tight font-serif sm:text-4xl mb-4">
                            Shop by Category
                        </h2>
                        <p className="text-lg text-muted-foreground">
                            Find your perfect brew from our diverse tea collection
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
                        {[
                            { name: "Black Tea", href: "/products?category=black-tea", color: "from-amber-500 to-orange-600" },
                            { name: "Green Tea", href: "/products?category=green-tea", color: "from-emerald-500 to-green-600" },
                            { name: "White Tea", href: "/products?category=white-tea", color: "from-slate-400 to-slate-600" },
                            { name: "Herbal Tea", href: "/products?category=herbal-tea", color: "from-purple-500 to-pink-600" },
                        ].map((category) => (
                            <Link
                                key={category.name}
                                href={category.href}
                                className="group relative overflow-hidden rounded-lg border bg-card p-8 text-center transition-all hover:shadow-lg"
                            >
                                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-5 transition-opacity group-hover:opacity-10`}></div>
                                <h3 className="relative text-xl font-semibold font-serif">{category.name}</h3>
                                <ArrowRight className="relative mx-auto mt-4 h-5 w-5 transition-transform group-hover:translate-x-1" />
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter Section */}
            <section className="py-16 sm:py-20 bg-gradient-to-br from-emerald-600 to-amber-600 text-white">
                <div className="container mx-auto px-4">
                    <div className="mx-auto max-w-2xl text-center">
                        <h2 className="text-3xl font-bold tracking-tight font-serif sm:text-4xl mb-4">
                            Join Our Tea Community
                        </h2>
                        <p className="text-lg text-emerald-50 mb-8">
                            Subscribe to receive exclusive offers, tea brewing tips, and updates on new arrivals.
                        </p>
                        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="rounded-md px-4 py-3 text-foreground flex-1 max-w-md"
                            />
                            <Button size="lg" variant="secondary">
                                Subscribe
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}